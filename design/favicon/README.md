# Imperial Route Favicon Package

Generated from the client-supplied square Imperial Route emblem.

- Artwork preserved without redesign, crop, or recoloring.
- High-quality Lanczos downsampling.
- Includes ICO, PNG sizes, Apple touch icon, Android Chrome icons, and web manifest.

Copy the package files into the Next.js project's `public/` directory.

Add to the root layout metadata (adjust paths if the app uses a different public asset convention):

```ts
export const metadata = {
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};
```

The `favicon-16x16.png` and `favicon-32x32.png` copies are also provided under descriptive names; rename or duplicate them to those conventional names when copying into `public/`.
