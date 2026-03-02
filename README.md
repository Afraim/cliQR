# cliQR — Custom QR Code Generator

`cliQR` is a lightweight browser-based QR generator built with plain HTML, CSS, and JavaScript.
It creates non-expiring QR codes for valid URLs, supports live style customization, optional center logo upload, and PNG download.

## Features

- URL validation (`http://` and `https://` only)
- Live QR preview while editing
- Dot style selection (Square, Rounded, Classy, Classy Rounded, Extra Rounded)
- Dot color picker
- Optional center logo upload
- Logo size control (10%–40%)
- One-click PNG export
- No backend required

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- [`qr-code-styling`](https://github.com/kozakdenys/qr-code-styling) (loaded via CDN)

## Project Structure

- `index.html` — App markup, layout, SEO metadata, and script includes
- `style.css` — App styles and responsive behavior
- `script.js` — Validation logic, live preview updates, logo handling, and download action

## Quick Start

1. Clone or download this folder.
2. Open `index.html` in a modern browser.
3. Paste a valid URL into the input field.
4. Customize style/color/logo if needed.
5. Click **Download PNG**.

## Usage Notes

- QR generation starts only when a valid URL is entered.
- The customization panel appears after you start typing a URL.
- The generated QR does not expire by itself; it only fails if your destination URL becomes unavailable.
- If the QR engine fails to load, check internet connectivity and reload (CDN dependency).

## Browser Compatibility

Works in current versions of major browsers:

- Chrome
- Edge
- Firefox
- Safari

## Known Limitation

The app currently depends on an online CDN for `qr-code-styling`:

```html
<script src="https://unpkg.com/qr-code-styling@1.9.2/lib/qr-code-styling.js" defer></script>
```

For full offline support, replace CDN usage with a local copy of the library.

## License

No license file is currently included in this repository.
