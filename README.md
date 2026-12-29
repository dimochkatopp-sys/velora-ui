# Velora UI

A small library of interactive components for static websites. Start with one HTML file, try the examples offline and export only the pages you need. The components use plain HTML, CSS and JavaScript with no runtime dependencies.

**[Download the project](https://github.com/dimochkatopp-sys/velora-ui/archive/refs/heads/main.zip)** · [Source files](lib) · [Business templates](templates) · [Contributing](CONTRIBUTING.md)

## Try the catalog

Unzip the project and open `index.html` in a modern browser. Press **/** to search. Select **Code** to copy a snippet or **Download HTML** to save a self-contained example. Under **Templates**, open a preview to download an entire landing page. No server, account or package installation is needed for the catalog.

## Add a component

Copy the `lib` directory and the MIT license to your project. Include the stylesheet and deferred script once per page.

```html
<link rel="stylesheet" href="lib/velora.css">
<script defer src="lib/velora.js"></script>

<div data-v-tabs>
  <div role="tablist" aria-label="Services">
    <button type="button">Design</button>
    <button type="button">Development</button>
  </div>
  <div data-v-panel>Brand identity and responsive layouts</div>
  <div data-v-panel>Landing pages and online stores</div>
</div>
```

The script generates IDs and connects the tabs to their panels. Each button needs one direct child panel in the same order. Add `aria-selected="true"` to choose another initial tab. Use Left, Right, Home or End to move between tabs. Without JavaScript the content remains readable.

| Example | Hook | Behavior |
| --- | --- | --- |
| Arrow button | `.v-btn` | Animated arrow in a child span |
| Tilt card | `data-v-tilt` | Pointer tilt with a static touch fallback |
| Segmented tabs | `data-v-tabs` | Keyboard navigation and linked panels |
| FAQ accordion | `.v-faq` | Native details and summary |
| Scroll reveal | `data-v-reveal` | Appears on entry to the viewport |
| Responsive menu | `data-v-menu` | Compact at 430px of container content width or less, Escape closes |
| Contact form | `.v-form` | Local validation and demo confirmation |
| Pricing card | `.v-price` | Offer with a link to a booking flow |

For dynamically inserted components, call `Velora.init(container)` on their parent. Repeating initialization skips existing nodes. To replay a reveal, call `Velora.reveal(element)` on an element with `data-v-reveal`. Motion respects the system reduced-motion setting.

## Customize a section

```css
.booking {
  --v-accent: #34245a;
  --v-on-accent: white;
  --v-surface: #f5f2ff;
  --v-ink: #221938;
  --v-radius: 12px;
}
```

## Templates and launch checklist

- [Forma](templates/forma.html) is a studio landing page with an expandable service list.
- [Lino](templates/lino.html) is a coffee bar page with a two-category menu and prices in PLN.

Replace example prices, contact details, hours and anchor destinations before publishing. The contact form demonstrates browser validation only. Connect your own endpoint and add server-side validation before accepting messages. No email, payments or analytics are configured.

## Development

Edit the files in `lib/`, `templates/` or `demo/`. The root `index.html` is generated. With Node.js 20+ run the following from the repository root.

```sh
node build.mjs
node tests/check.mjs
```

To run the browser checks, serve the repository locally, for example with `python -m http.server 8000 --bind 127.0.0.1`, then open `http://127.0.0.1:8000/tests/browser.html`. The suite covers five viewport widths, keyboard controls, repeat initialization, dialogs, filtering and local form behavior.

## License

[MIT](LICENSE) © 2026 VELORA UI contributors. Include the license and copyright notice with copies or substantial portions of the software.
