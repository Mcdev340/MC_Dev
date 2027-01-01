"use client";

import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { tourState } from "@/components/tour/tourState";

/** Courbe douce 0 → 1 (départ et arrivée en douceur). */
function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

/*
 * Scène 3D du haut de la page d'accueil : une sphère qui ondule (déformée par
 * un bruit dans le shader) et parcourue de courbes de niveau, comme une carte.
 * Trois satellites, un par métier, tournent autour. Le tout suit doucement la
 * souris. Sur tablette, la scène passe derrière le texte, assombrie et en partie
 * hors de l'écran ; sur téléphone, c'est un horizon en bas de l'écran.
 * Chargée uniquement dans le navigateur (voir HeroCanvas.tsx).
 */

type Pointer = MutableRefObject<{ x: number; y: number }>;
export type SceneQuality = "high" | "low";

const QUALITY = {
  high: { blobDetail: 48, particles: 1400 },
  low: { blobDetail: 20, particles: 500 },
} as const;

const COLORS = {
  deep: "#06182f",
  mid: "#0b4a6f",
  violet: "#8b5cf6",
  cyan: "#22d3ee",
  particles: "#a5f3fc",
} as const;

/** Couleur du satellite de chaque métier : web, mobile, IA. */
const SATELLITE_COLORS = ["#22d3ee", "#60a5fa", "#a78bfa"] as const;

/** Luminosité de la sphère quand le texte est posé devant elle (1 : normale). */
const BACKDROP_BRIGHTNESS = 0.5;

/* Bruit de simplex 3D (Ashima Arts, licence MIT) */
const SIMPLEX_NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

const BLOB_VERTEX = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uDive;
varying vec3 vNormal;
varying vec3 vViewPos;
varying float vDisplace;
${SIMPLEX_NOISE}
void main() {
  float slow = snoise(normal * 1.3 + vec3(uTime * 0.22));
  float fast = snoise(normal * 3.2 + vec3(uTime * 0.45 + uMouse.x, uMouse.y, 0.0));
  // Pendant la plongée, la surface s'agite de plus en plus
  float displace = (slow * 0.26 + fast * (0.07 + uDive * 0.12) + length(uMouse) * 0.06 * slow) * (1.0 + uDive * 1.3);
  vec3 pos = position + normal * displace;
  vDisplace = displace;
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vViewPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const BLOB_FRAGMENT = /* glsl */ `
uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uViolet;
uniform vec3 uCyan;
uniform vec3 uTint;
uniform float uBrightness;
varying vec3 vNormal;
varying vec3 vViewPos;
varying float vDisplace;
void main() {
  vec3 viewDir = normalize(-vViewPos);
  vec3 normal = normalize(vNormal);
  float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.6);
  float light = 0.5 + 0.5 * dot(normal, normalize(vec3(-0.55, 0.75, 0.5)));
  // Creux bleu nuit, crêtes éclairées
  vec3 base = mix(uDeep, uMid, smoothstep(-0.2, 0.28, vDisplace)) * (0.55 + 0.75 * light);
  // Courbes de niveau, d'une épaisseur constante à l'écran
  float level = vDisplace * 26.0;
  float edge = abs(fract(level - 0.5) - 0.5) / max(fwidth(level), 0.0001);
  float line = 1.0 - smoothstep(0.4, 1.6, edge);
  vec3 color = base + uTint * line * (0.28 + 0.55 * light) + uTint * fresnel * 0.85;
  // Face intérieure (caméra entrée dans la sphère) : un tunnel de bandes lumineuses
  if (!gl_FrontFacing) {
    float bands = 0.5 + 0.5 * sin(vDisplace * 18.0 + vViewPos.z * 2.5);
    color = mix(uViolet, uCyan, bands) * (0.55 + 0.45 * bands);
  }
  gl_FragColor = vec4(color * uBrightness, 1.0);
}
`;

/** À partir de cette largeur (lg), la sphère est à côté du texte et non derrière. */
const WIDE_MIN_WIDTH = 1024;
/** En dessous (md), la sphère est un horizon : une planète qui se lève en bas de l'écran, sous le texte. */
const HORIZON_MAX_WIDTH = 768;
/** Taille de la sphère : au repos, et en horizon. */
const REST_SCALE = 0.94;
const HORIZON_SCALE = 1.6;

/** three.js convertit les couleurs en linéaire : ce shader les affiche telles quelles, on annule la conversion. */
function screenColor(hex: string): THREE.Color {
  return new THREE.Color(hex).convertLinearToSRGB();
}

/** Sphère déformée par le bruit, qui réagit à la souris. */
function NeonBlob({ pointer, detail }: { pointer: Pointer; detail: number }) {
  const restBrightness = useThree(({ size }) => (size.width >= WIDE_MIN_WIDTH ? 1 : BACKDROP_BRIGHTNESS));
  const mesh = useRef<THREE.Mesh>(null);
  const target = useMemo(() => new THREE.Vector2(), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uDive: { value: 0 },
      uDeep: { value: new THREE.Color(COLORS.deep) },
      uMid: { value: new THREE.Color(COLORS.mid) },
      uViolet: { value: new THREE.Color(COLORS.violet) },
      uCyan: { value: new THREE.Color(COLORS.cyan) },
      uTint: { value: screenColor(COLORS.cyan) },
      uBrightness: { value: BACKDROP_BRIGHTNESS },
    }),
    [],
  );

  useFrame((_, delta) => {
    const dive = tourState.enabled ? tourState.dive : 0;
    uniforms.uTime.value += delta * (1 + dive * 2.5);
    uniforms.uDive.value = dive;
    // Le texte s'efface au début de la plongée : la sphère retrouve alors son éclat
    uniforms.uBrightness.value = THREE.MathUtils.lerp(restBrightness, 1, Math.min(1, dive * 2));
    uniforms.uMouse.value.lerp(target.set(pointer.current.x, pointer.current.y), 0.05);
    if (mesh.current) {
      mesh.current.rotation.y += delta * (0.12 + dive * 1.1);
      mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, pointer.current.y * 0.35, 0.04);
    }
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.25, detail]} />
      {/* Deux faces : quand la caméra entre dans la sphère, l'intérieur reste coloré */}
      <shaderMaterial vertexShader={BLOB_VERTEX} fragmentShader={BLOB_FRAGMENT} uniforms={uniforms} side={THREE.DoubleSide} />
    </mesh>
  );
}

/** Étiquettes HTML des satellites, positionnées par la scène (voir HeroCanvas). */
export type SatelliteLabels = MutableRefObject<(HTMLSpanElement | null)[]>;

const ORBIT_RADIUS = 1.84;
/** Autour de la sphère, une étiquette se lirait mal : on la masque en deçà de cette distance. */
const LABEL_CLEARANCE = 1.45;
/** Inclinaison de l'orbite, et angle de départ du premier satellite (à droite, vers l'avant). */
const ORBIT_TILT = [0.42, 0, -0.16] as const;
const START_ANGLE = 0.95;
const TURN = (Math.PI * 2) / SATELLITE_COLORS.length;
/** Vitesse de l'orbite, en radians par seconde : un tour en 40 secondes environ. */
const ORBIT_SPEED = 0.16;

/** Trois satellites sur une même orbite : un par métier. */
function Satellites({ labels }: { labels: SatelliteLabels }) {
  const orbit = useRef<THREE.Group>(null);
  const satellites = useRef<(THREE.Mesh | null)[]>([]);
  const projected = useMemo(() => new THREE.Vector3(), []);
  const center = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera, size }, delta) => {
    if (!orbit.current) return;
    orbit.current.rotation.y -= delta * ORBIT_SPEED;

    const dive = tourState.enabled ? tourState.dive : 0;
    const clearance = LABEL_CLEARANCE * orbit.current.getWorldScale(center).x;
    orbit.current.getWorldPosition(center);
    satellites.current.forEach((mesh, i) => {
      const label = labels.current[i];
      if (!mesh || !label) return;
      mesh.getWorldPosition(projected);
      const overSphere = Math.hypot(projected.x - center.x, projected.y - center.y) < clearance;
      projected.project(camera);
      const x = (projected.x * 0.5 + 0.5) * size.width;
      const y = (0.5 - projected.y * 0.5) * size.height;
      label.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, 16px)`;
      label.style.opacity = String(Math.max(0, 1 - dive * 6) * (overSphere ? 0 : 0.85));
    });
  });

  return (
    <group rotation={[...ORBIT_TILT]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[ORBIT_RADIUS, 0.005, 8, 160]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.45} />
      </mesh>
      <group ref={orbit}>
        {SATELLITE_COLORS.map((color, i) => {
          const angle = START_ANGLE + i * TURN;
          return (
            <mesh
              key={color}
              ref={(mesh) => void (satellites.current[i] = mesh)}
              position={[Math.sin(angle) * ORBIT_RADIUS, 0, Math.cos(angle) * ORBIT_RADIUS]}
            >
              <sphereGeometry args={[0.062, 24, 24]} />
              <meshBasicMaterial color={color} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/** Taille maximale d'une étoile à l'écran (en pixels du canvas), même tout près de la caméra. */
const MAX_STAR_SIZE = "9.0";

/**
 * Par défaut, three.js dessine chaque point en carré, sans limite de taille.
 * On retouche son shader : étoiles rondes au bord doux, et taille plafonnée.
 */
function roundStars(shader: THREE.WebGLProgramParametersWithUniforms) {
  shader.vertexShader = shader.vertexShader.replace(
    "#include <logdepthbuf_vertex>",
    `gl_PointSize = min(gl_PointSize, ${MAX_STAR_SIZE});
    #include <logdepthbuf_vertex>`,
  );
  shader.fragmentShader = shader.fragmentShader.replace(
    "vec4 diffuseColor = vec4( diffuse, opacity );",
    `vec4 diffuseColor = vec4( diffuse, opacity );
    diffuseColor.a *= 1.0 - smoothstep(0.25, 0.5, length(gl_PointCoord - 0.5));`,
  );
}

/** Nuage de particules réparties dans une coquille autour de la sphère. */
function Particles({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.6 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      data[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      data[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      data[i * 3 + 2] = radius * Math.cos(phi);
    }
    return data;
  }, [count]);

  useFrame((_, delta) => {
    const dive = tourState.enabled ? smooth(tourState.dive) : 0;
    if (points.current) {
      points.current.rotation.y += delta * (0.02 + dive * 0.5);
      points.current.rotation.x += delta * 0.008;
      // Pendant la plongée, le nuage s'ouvre : les particules filent autour de la caméra
      points.current.scale.setScalar(1 + dive * 2.4);
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={COLORS.particles}
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        onBeforeCompile={roundStars}
      />
    </points>
  );
}

/**
 * Place la scène (à droite du texte sur grand écran ; derrière lui et à moitié
 * hors de l'écran sur tablette ; en horizon sous lui sur téléphone), la fait basculer au défilement
 * et déplace la caméra selon la souris.
 */
function Rig({ pointer, children }: { pointer: Pointer; children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const lastViewOffset = useRef(0);
  const { viewport, size, camera } = useThree();
  const wide = size.width >= WIDE_MIN_WIDTH;
  const horizon = size.width < HORIZON_MAX_WIDTH;
  // Petit téléphone : le texte descend plus bas, l'horizon aussi
  const baseX = horizon ? viewport.width * 0.12 : viewport.width * (wide ? 0.255 : 0.42);
  const baseY = horizon ? viewport.height * (size.height < 680 ? -0.62 : -0.52) : wide ? 0 : viewport.height * 0.12;
  const baseScale = horizon ? HORIZON_SCALE : REST_SCALE;

  useFrame(() => {
    const g = group.current;
    let parallax = 1;
    let viewOffset = 0;

    if (tourState.enabled) {
      // Visite : la sphère vient d'abord au centre de la partie visible (center),
      // puis grossit et la caméra fonce dedans en accélérant (zoom). La caméra ne
      // traverse la surface que vers 87 % de la plongée, quand la lumière monte.
      const dive = smooth(Math.min(1, tourState.dive * 1.8));
      const zoom = Math.pow(tourState.dive, 2.2);
      parallax = 1 - dive;
      // Haut de page plus haut que l'écran (téléphone) : il est figé par le bas.
      // On décale le cadrage de l'image pour que le centre de la scène tombe au
      // centre de la partie visible, et non au centre du canvas.
      const visible = window.innerHeight - 64;
      if (size.height > visible) viewOffset = Math.round(((visible - size.height) / 2) * dive);
      if (g) {
        g.position.x = THREE.MathUtils.lerp(g.position.x, baseX * (1 - dive), 0.2);
        g.position.y = THREE.MathUtils.lerp(g.position.y, baseY * (1 - dive), 0.2);
        g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, tourState.dive * 1.4, 0.2);
        const scale = THREE.MathUtils.lerp(baseScale, REST_SCALE, dive) * (1 + zoom * (wide ? 1.8 : 3));
        g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, scale, 0.2));
      }
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6 - zoom * 3.8, 0.2);
    } else {
      const progress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
      if (g) {
        g.position.x = THREE.MathUtils.lerp(g.position.x, baseX, 0.08);
        g.position.y = THREE.MathUtils.lerp(g.position.y, baseY + progress * 1.4, 0.08);
        g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, progress * 0.7, 0.08);
        const scale = baseScale * (1 - progress * 0.25);
        g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, scale, 0.08));
      }
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6, 0.08);
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.current.x * 0.45 * parallax, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.current.y * 0.3 * parallax, 0.04);
    camera.lookAt(0, 0, 0);

    if (viewOffset !== lastViewOffset.current) {
      lastViewOffset.current = viewOffset;
      const cam = camera as THREE.PerspectiveCamera;
      if (viewOffset === 0) cam.clearViewOffset();
      else cam.setViewOffset(size.width, size.height, 0, viewOffset, size.width, size.height);
    }
  });

  // Placée d'emblée au bon endroit : sinon elle glisse depuis le centre, devant le texte
  return (
    <group ref={group} position={[baseX, baseY, 0]} scale={baseScale}>
      {children}
    </group>
  );
}

type HeroSceneProps = {
  /** false : la scène est hors de l'écran, on arrête de la dessiner. */
  active: boolean;
  quality: SceneQuality;
  labels: SatelliteLabels;
  /** Appelé quand le premier rendu WebGL est prêt (pour le fondu d'apparition). */
  onReady?: () => void;
};

export default function HeroScene({ active, quality, labels, onReady }: HeroSceneProps) {
  const pointer = useRef({ x: 0, y: 0 });
  const settings = QUALITY[quality];

  // La souris est suivie sur toute la fenêtre : le texte posé par-dessus
  // le canvas ne bloque pas l'effet.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      dpr={[1, quality === "high" ? 1.75 : 1.25]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      onCreated={() => onReady?.()}
      style={{ pointerEvents: "none" }}
    >
      <Rig pointer={pointer}>
        <NeonBlob pointer={pointer} detail={settings.blobDetail} />
        <Satellites labels={labels} />
      </Rig>
      <Particles count={settings.particles} />
    </Canvas>
  );
}
