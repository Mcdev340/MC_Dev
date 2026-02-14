# Images des projets

Pour chaque projet, ajoutez dans un dossier portant l’**id** du projet :

- `cover.jpg` — image de la carte (liste portfolio)
- `hero.jpg` — grande image du hero (page détail)
- `screen1.jpg`, `screen2.jpg`, `screen3.jpg` — captures d’écran (optionnel, 4 à 6 max conseillé)

Exemple :

```
/public/projects/
  kanate/
    cover.jpg
    hero.jpg
    screen1.jpg
    screen2.jpg
    screen3.jpg
  ataaba/
    cover.jpg
    hero.jpg
    screen1.jpg
    screen2.jpg
    screen3.jpg
```

Les chemins dans `src/data/projects.ts` doivent correspondre (ex. `"/projects/kanate/cover.jpg"`).
