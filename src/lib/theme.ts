export const THEME_STORAGE_KEY = "theme";

/**
 * Script lancé avant l'affichage : applique le thème enregistré, sinon celui
 * du système, pour éviter un flash de la mauvaise couleur.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;
