Dossier pour les médias des projets portfolio.

Pour remplacer les images de démo par vos propres visuels :

- Kanate : placez vos images dans public/portfolio/kanate/
  (ex. interface-1.jpg, api-dashboard.jpg)
  Puis mettez à jour le tableau "images" du projet "kanate" dans src/lib/projects.ts
  avec les chemins : "/portfolio/kanate/interface-1.jpg", etc.

- ATAABA : placez vos images dans public/portfolio/ataaba/
  (ex. dashboard.jpg, tableaux-bord.jpg)
  Mettez à jour le tableau "images" du projet "ataaba" dans src/lib/projects.ts.

Vidéos :
- Placez vos fichiers .mp4 dans public/portfolio/kanate/ ou public/portfolio/ataaba/
  (ex. demo.mp4, parcours.mp4)
  Les URLs dans projects.ts pointent déjà vers /portfolio/kanate/demo.mp4 etc.
  Dès que les fichiers existent ici, les vidéos s'afficheront sur les pages détail.
