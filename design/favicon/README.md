# Favicon Package

The package is generated from the supplied standalone IR crowned globe and aircraft emblem. The artwork is proportionally cropped to a square and downsampled with Lanczos; it is not redrawn, stretched, or recolored.

Included:
- `favicon.ico` with 16, 32, and 48px frames
- PNG icons at 16, 32, 48, 64, 96, 128, 180, 192, 256, and 512px
- `apple-touch-icon.png` (180px)
- `android-chrome-192x192.png`
- `android-chrome-512x512.png`
- `site.webmanifest`
- `icon-source.png` (square source crop used for resizing)

Copy the icon files into the Next.js `public/` directory. Add metadata references for the favicon, Apple touch icon, and web manifest using the existing Next.js metadata convention. Keep the original client-provided emblem outside this generated package as the master artwork.

The generated package is also provided as a downloadable ZIP to the project owner. Review actual browser-tab rendering at 16px and 32px before release; small-size legibility is constrained by the detail in the source artwork.
