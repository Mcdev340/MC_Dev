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
 * Scène 3D du haut de la page d'accueil : une sphère néon qui ondule
 * (déformée par un bruit dans le shader), une coque filaire, deux anneaux
 * et un nuage de particules. Le tout suit doucement la souris et bascule
 * quand on fait défiler la page.
 * Chargée uniquement dans le navigateur (voir HeroCanvas.tsx).
 */

type Pointer = MutableRefObject<{ x: number; y: number }>;
export type SceneQuality = "high" | "low";

const QUALITY = {
  high: { blobDetail: 48, particles: 1400 },
  low: { blobDetail: 20, particles: 500 },
} as const;

const COLORS = {
  deep: "#4c1d95",
  violet: "#a855f7",
  cyan: "#22d3ee",
  rim: "#e9d5ff",
  particles: "#a5f3fc",
} as const;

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
uniform vec3 uViolet;
uniform vec3 uCyan;
uniform vec3 uRim;
varying vec3 vNormal;
varying vec3 vViewPos;
varying float vDisplace;
void main() {
  vec3 viewDir = normalize(-vViewPos);
  float fresnel = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 3.0);
  float t = smoothstep(-0.22, 0.3, vDisplace);
  vec3 base = mix(uDeep, uViolet, t);
  base = mix(base, uCyan, smoothstep(0.12, 0.32, vDisplace));
  // Liseré lumineux violet -> cyan sur les bords, sans saturer en blanc
  vec3 rim = mix(uViolet, uCyan, fresnel);
  rim = mix(rim, uRim, fresnel * 0.25);
  vec3 color = base * 0.6 + rim * fresnel * 0.95;
  // Face intérieure (caméra entrée dans la sphère) : un tunnel de bandes lumineuses
  if (!gl_FrontFacing) {
    float bands = 0.5 + 0.5 * sin(vDisplace * 18.0 + vViewPos.z * 2.5);
    color = mix(uViolet, uCyan, bands) * (0.55 + 0.45 * bands);
  }
  gl_FragColor = vec4(color, 1.0);
}
`;

/** Sphère néon déformée par le bruit, qui réagit à la souris. */
function NeonBlob({ pointer, detail }: { pointer: Pointer; detail: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const target = useMemo(() => new THREE.Vector2(), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uDive: { value: 0 },
      uDeep: { value: new THREE.Color(COLORS.deep) },
      uViolet: { value: new THREE.Color(COLORS.violet) },
      uCyan: { value: new THREE.Color(COLORS.cyan) },
      uRim: { value: new THREE.Color(COLORS.rim) },
    }),
    [],
  );

  useFrame((_, delta) => {
    const dive = tourState.enabled ? tourState.dive : 0;
    uniforms.uTime.value += delta * (1 + dive * 2.5);
    uniforms.uDive.value = dive;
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

/** Coque filaire et anneaux qui tournent autour de la sphère. */
function Orbits() {
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.06;
      shell.current.rotation.z += delta * 0.03;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.25;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.18;
  });

  return (
    <>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.95, 1]} />
        <meshBasicMaterial color={COLORS.cyan} wireframe transparent opacity={0.14} />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.45, 0.008, 8, 160]} />
        <meshBasicMaterial color={COLORS.violet} transparent opacity={0.8} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.7, -0.5, 0.4]}>
        <torusGeometry args={[2.8, 0.005, 8, 160]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.55} blending={THREE.AdditiveBlending} />
      </mesh>
    </>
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

/** Sur téléphone et tablette : distance (en unités 3D) entre le haut du canvas et le centre de la sphère. */
const NARROW_TOP_OFFSET = 0.95;

/**
 * Place la scène (à droite sur grand écran, en haut et plus petite sur
 * téléphone, au-dessus du texte), la fait basculer au défilement et
 * déplace la caméra selon la souris.
 */
function Rig({ pointer, children }: { pointer: Pointer; children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const lastViewOffset = useRef(0);
  const { viewport, size, camera } = useThree();
  const wide = size.width >= 1024;
  const baseX = wide ? viewport.width * 0.24 : 0;
  const baseY = wide ? 0 : viewport.height / 2 - NARROW_TOP_OFFSET;
  const baseScale = wide ? 1 : size.width >= 640 ? 0.62 : 0.5;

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
        const scale = baseScale * (1 + zoom * (wide ? 1.8 : 3));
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

  return <group ref={group}>{children}</group>;
}

type HeroSceneProps = {
  /** false : la scène est hors de l'écran, on arrête de la dessiner. */
  active: boolean;
  quality: SceneQuality;
  /** Appelé quand le premier rendu WebGL est prêt (pour le fondu d'apparition). */
  onReady?: () => void;
};

export default function HeroScene({ active, quality, onReady }: HeroSceneProps) {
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
        <Orbits />
      </Rig>
      <Particles count={settings.particles} />
    </Canvas>
  );
}
