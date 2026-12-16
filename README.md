# Ryan Blackwood · Technical Portfolio

A responsive static portfolio hosted through GitHub Pages. The home page introduces Ryan, highlights five projects, and provides experience, skills, education, and contact information.

## Local development

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4173. Refresh after editing templates or content. Set the `PORT` environment variable to change the port.

```sh
npm run check
npm run preview
```

The build generates HTML in the repository root. The checked-in HTML is what GitHub Pages serves. Edit `src/templates.js` and `data.js`, then run `npm run build` and commit the generated pages. Edit `styles.css` for the visual design and `app.js` for navigation and gallery interactions. The 3D viewer uses native WebGL and has no third-party dependencies.

## Content and assets

- `data.js` holds the profile, experience, skills, and project galleries.
- `src/templates.js` contains page templates and project pages and conceptual illustrations.
- `src/icons.js` contains inline icons.
- `assets/images/` contains optimized project photos and the portrait. Cavalier speaker images have AI-softened backgrounds.
- `assets/files/RyanBResume.PDF` is the public résumé linked from the navigation and home page.
- `tests/` verifies content, local links, and simulated interaction behavior.

The 3D library at `models.html` uses `cad-manifest.json` to group files under `cad/`. STL meshes can be orbited, panned, zoomed, and viewed in wireframe. FreeCAD and CTB files are available for download. See `CAD_ASSET_STRUCTURE.md` for adding models.

## Publishing

The site uses the repository's existing GitHub Pages branch deployment. After editing, run `npm run check`, commit the source and generated HTML, and push to `main`. Check the Pages deployment in the repository's Actions tab.

Review contact information and photos before publishing updates. The portrait is derived from the existing `profile-orb.png` and the restoration photo exports omit EXIF metadata.
