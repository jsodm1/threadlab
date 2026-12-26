# Threadlab 2.0

A browser-based polo designer for the Cyber Threat Intelligence Analysis uniform.

This is the development branch. [Download the v2.0 ZIP](https://github.com/jsodm1/threadlab/archive/refs/heads/v2.0.zip), extract it, then open `index.html` in Chrome or Edge. The [existing website](https://jsodm1.github.io/threadlab/) runs the separate `gh-pages` branch.

## Try the editor

- **Colors** has 30 full-shirt presets. Filter by light, dark or bold. Choose Custom for HEX entry, a body gradient, individual sleeves, cuffs, trim, shoulder, collar and button. Left and right refer to the flat artwork as viewed.
- **Mobile** supports a draggable panel handle. Tap it to expand or restore the panel. Tap the active tool to collapse it. Pinch the artwork to zoom, drag the background to pan when zoomed in, or double-tap empty space to reset.
- **Text and Logos** let you select the original artwork or add new layers. Use a flat view to drag. Images are rasterized on import. The editor supports PNG, JPG, WebP and self-contained SVG images.
- **Layers** lets you select, rename, move, duplicate, lock and hide layers. You can delete added layers. The six template layers stay available for reset. A project has up to 40 layers.
- **3D** maps the design onto a lightweight polo mesh. Drag to rotate and tilt, use the quarter-turn buttons or start automatic rotation. Use Export to capture the current angle.
- **Project** saves editable JSON. The editor can read the original Threadlab files. Browser recovery is local and uses a separate storage key from version 1. Save large designs as files to avoid browser storage limits.
- **Export** creates PNG and JPG previews of the front, back, both sides or a 3D snapshot. PNG supports a transparent background. The 2× option enlarges the image.
- **Team** accepts up to 40 codenames, one per line. Add sizes and quantities with comma- or tab-separated columns. Simple CSV files can include the header shown below. Use plain values without embedded commas. Download the order list or a ZIP containing the list and one design per row.

```csv
Codename,Size,Quantity
SPECTRE,L,1
PHANTOM,XL,2
```

## Hosting

The HTML includes all rendering code, fonts and shirt artwork. For HTTPS hosting, keep the manifest, service worker and icon beside the HTML to enable offline caching in supported browsers. Direct file use requires only the HTML. No build or account is required.

## Artwork

The two photographed views guide the fabric masks. The depth, side seams, sleeve wrap and collar are approximations. Placement close to seams and sleeve graphics may differ in 3D. Check both flat views before sharing. The editor makes mockups. Production requires the supplier’s garment panel templates.

Project by [Jayson Del Monte](https://github.com/jsodm1). Inter, Barlow Condensed and Space Grotesk are distributed under the SIL Open Font License included in the HTML. Organization logos belong to their respective owners.
