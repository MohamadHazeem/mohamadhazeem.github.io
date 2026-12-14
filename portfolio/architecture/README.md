# Solution Architecture Portfolio

Open `index.html` for the full deck. Edit the standalone numbered HTML files and `slides/theme.css`. Run `./sync-index.sh` after editing to update the combined document, or run a full build.

## Build

Run `./build.sh`. It prefers Node.js with the Playwright package and its Chromium browser installed. On macOS without Playwright it uses Google Chrome. All rendering inputs are local.

The layout uses a 12-column grid with 80 px margins and 40 px gutters. SVG connectors share the 1760 × 728 diagram area. Primary labels are at least 28 px. Secondary descriptions use 24 px. Print styles add the evaluation model type, speech locales and selected security details to the PDF.

- `./build.sh --playwright` runs `render.cjs` sequentially at 1920 × 1080 and 2× scale. It checks icons, metadata, font sizes, text bounds and collisions. The display titles on the cover and closing need a visual check because their font boxes share leading.
- `./build.sh --chrome` selects the Chrome CLI. Set `CHROME` to specify an alternate executable.
- When the sandbox blocks local browser startup, run `./sync-index.sh` first. In a connected Playwright browser, use the `render` function from `render.cjs` with the browser, absolute deck directory, staging directory and ordered slide basenames without extensions. Confirm an empty issues report, then run `./build.sh --from-playwright DIR` with that staging directory. This validates and installs the existing render. The supplied exports used this route.

All modes check PNG dimensions and the PDF size before replacing the exports. With `pdfinfo` installed they also check the page count.

- `out/Mohamad-Hazeem-Solution-Architecture-Portfolio.pdf` contains 13 landscape pages.
- `out/png/` contains 13 individual 3840 × 2160 images.

## Assets and examples

Clash Display and Satoshi come from Fontshare, Instrument Serif from Google Fonts. Microsoft icons come from the local Azure V24, Entra, Fabric, Dynamics 365, Power Platform, Office and proposal collections. Additional SVGs come from Microsoft’s [Defender](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/3446312-microsoft-defender), [Defender XDR](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/287763-integrations-icon-02-microsoft-defender-xdr-24x24) and [Security Copilot](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/3372852-sci-icon-copilot-24x24) assets. The Cloud Apps row uses the Defender family mark. The Azure Storage Accounts mark identifies the SFTP endpoint. Procurement, banks, third-party systems and the accelerator catalogue use original gold line glyphs. The closing row uses neutral monograms for Liferay and webMethods.

The Arabic archive exchange and contact-centre hand-off are fictional. The QA coverage figure is a design target. For technical context see Microsoft Learn on [Dataverse and Fabric](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-view-in-fabric), [Foundry and MCP](https://learn.microsoft.com/en-us/azure/ai-foundry/agents/how-to/tools/model-context-protocol), and [speech locales](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support).
