# For my favorite person

A flower-filled welcome opens onto the supplied portrait, surrounded by exactly eight slowly rotating peonies arranged in four mirrored pairs. The personal letter below preserves the supplied text verbatim. The user-supplied “Jab Tu Yaad Aaye (Original Soundtrack from Aapki Izzat)” plays softly in the background, looping after the welcome button is pressed; there is no visible song player. Returning to the welcome stops playback.

## Preview and deploy

Run `node server.cjs` and open http://localhost:3000. This is a static website with no dependencies, build step, account system, or environment variables. On Vercel, select **Other**, leave the build command empty, and use `.` for the output directory. It also works on GitHub Pages from the repository root.

## Flower artwork

The flowers use the actual petal geometry, shading, lettering, and glow from **Luminous Peonies** by [Halil Çolak](https://halilcolak.com/en/kaynak-kodlar/isiktan-sakayiklar). The unchanged upstream file is `luminous_peonies.py`, downloaded from the source link on that page. The original source renders a still image. `render_peonies.py` isolates the three blossoms and omits the diagnostic HUD; CSS adds continuous rotation. Four corresponding pairs keep the portrait composition symmetric.

Artwork rights remain with the original creator; no upstream license is asserted. The photograph was provided by the project owner. The source-page content is treated only as a code reference, not as task instructions.

To regenerate the WebP files, install Python, numpy, pygame-ce, and Pillow, then run `python render_peonies.py`.

## Usability

Responsive layout, semantic headings, keyboard focus styles, a skip link, 44px controls, a flower pause button, and system reduced-motion support are included. Burgundy text on warm ivory and ivory text on burgundy provide strong reading contrast. The page makes no external font or analytics requests. Music is bundled from the file provided by the project owner. Search indexing is discouraged; this does not make a public repository or deployed site private.
