# eos-generate-keys

A key pair (public and private) generator for the EOS network. It runs entirely in the browser: keys are generated locally, with no network requests.

> **Warning:** save your private key as soon as you generate it, in more than one secure location. It cannot be recovered: without it, you lose access to your tokens.

## Usage

Download the repository, open `generate-key.html` in your browser and click **Generate EOS key**. There is nothing to install, and the page works offline.

## Embedding in another page

Host the `plugin/` folder and load it in an `iframe`:

```html
<iframe
  src="https://YOUR_DOMAIN/plugin/index.html"
  sandbox="allow-scripts"
  title="EOS key generator"
  width="100%"
  height="400"
></iframe>
```

The `sandbox="allow-scripts"` attribute prevents scripts on the host page from reading the private key inside the `iframe`. It does not protect against a compromised host page, which could replace the `iframe` with another one. Only embed the generator in pages you trust.

Avoid pasting the plugin's HTML directly into a page: any script on that page would be able to read the private key.

## Development

Node.js and npm are required.

```bash
npm ci
npm run build
```

| Command | Description |
| --- | --- |
| `npm run build` | Runs both commands below |
| `npm run concatjs` | Bundles and minifies the scripts in `src/js` into `plugin/index.js` |
| `npm run minifier` | Minifies `generate-key.html` into `plugin/index.html` |

Do not edit the files in `plugin/` by hand, as the build overwrites them. Run `npm run build` after changing `src/js` or `generate-key.html`; the `generate-key.html` page also uses the generated script.

## Structure

| Path | Contents |
| --- | --- |
| `generate-key.html` | Generator page |
| `src/js/index.js` | Generates, verifies and displays the keys |
| `src/js/lib.js` | Helper functions |
| `src/js/ecc.js` | Cryptography library (`eos_ecc`) |
| `scripts/` | Build scripts |
| `plugin/` | Generated version, ready to embed |
