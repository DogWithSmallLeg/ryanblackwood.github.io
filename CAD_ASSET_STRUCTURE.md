# CAD library

The model library at `models.html` reads its catalog from `cad-manifest.json` during the site build. Original files remain under `cad/` in their existing folders.

## Categories

- **Tabletop tiles** — the three TileBase meshes and the PowerTile V1 print file.
- **Car audio** — the mid-speaker mount halves and universal tweeter mount.
- **Tool organization** — the two socket-tree prototypes.

STL meshes open in the interactive viewer. FreeCAD documents and CTB printer files are download-only. A CTB-only entry has no 3D preview until a corresponding STL is added.

## Add a model

1. Place the original files under a project folder in `cad/`.
2. Add a project to `cad-manifest.json` with a unique `id`, a `family`, title, description, and paths in `files`. Use the keys `stl`, `freecad`, and `ctb` as applicable.
3. Run `npm run check` and commit the generated HTML with the manifest and assets.

The browser renders STL geometry in native file coordinates. STL does not specify units. Models are loaded only when selected.
