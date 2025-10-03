src/
 ├─ app/
 │   ├─ layout.tsx        # layout global (tous les composants partagés)
 │   ├─ page.tsx          # page d’accueil
 │   ├─ poemes/
 │   │   └─ page.tsx      # page Poèmes
 │   └─ auteurs/
 │       └─ page.tsx      # page Auteurs
 ├─ components/
 │   ├─ Navbar.tsx        # Composant interchangeable
 │   ├─ Footer.tsx
 │   ├─ Container.tsx
 │   ├─ PoemeCard.tsx     # carte réutilisable pour afficher un poème
 │   └─ LayoutSwitcher.tsx# (optionnel, permet de changer de layout facilement)
 └─ styles/
     └─ global.css
