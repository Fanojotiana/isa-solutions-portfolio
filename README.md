# ISA Solutions — Portfolio

Site vitrine statique (HTML / CSS / JS, sans build) inspiré de la mise en page de mampii.com,
avec les photos et contenus de isasolutions.mg.

## Ouvrir le site
Double-cliquez sur `index.html`, ou servez le dossier :

```
npx serve .        # ou : python -m http.server
```

## Structure
- `index.html` — Accueil (hero diaporama, réalisations en panneaux, approche, atelier, offres, clients)
- `portfolio.html` — Galerie Laser Labs filtrable + visionneuse (lien direct : `portfolio.html#sign`, `#trophy`, `#labels`, `#cake-topper`, `#decoration`, `#fim`)
- `about.html` — Outsourcing, atouts, méthodologie, PaperCut
- `contact.html` — Coordonnées, formulaire (ouvre le logiciel de messagerie), carte
- `css/style.css` — styles (thème sombre / clair)
- `js/main.js` — en-tête, pied de page, diaporama, galerie, lightbox, formulaire
- `js/data.js` — liste des photos de la galerie et catégories
- `assets/img/` — images téléchargées depuis isasolutions.mg (`gallery/<id>.jpg` = photos Laser Labs)

## Ajouter une photo à la galerie
Déposez `assets/img/gallery/<id>.jpg` puis ajoutez `{"id": <id>, "cat": "sign"}` dans `js/data.js`.
