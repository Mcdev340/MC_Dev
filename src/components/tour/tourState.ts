/**
 * État partagé de la visite de l'accueil.
 * Écrit par HomeTour (au rythme du défilement), lu à chaque image par la
 * scène 3D (HeroScene) : pas de rendu React, donc aucune saccade.
 */
export const tourState = {
  /** true quand la visite animée est active (sinon la scène garde son comportement simple). */
  enabled: false,
  /** Avancement de la plongée dans la sphère : 0 = au repos, 1 = la caméra est entrée. */
  dive: 0,
};
