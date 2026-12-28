# Smart Tile Designer

**Version 1.0.0** | Custom dashboard card for Home Assistant

Create personalized dashboard tiles using a visual editor, without writing YAML for each tile.

## Features

- Visual drag-and-drop placement of labels and entity values
- Optional 10% snap grid with center guides
- Background image from Home Assistant media, entity picture or URL
- Editable tile name, free text, main entity and two additional entities
- Individual font family, size, weight, color, shadow and background styling
- Tile navigation, entity actions and dashboard/view search
- Local design templates, undo and redo
- German interface with English translations (some text may still be untranslated)

## Installation

[Open Smart Tile Designer in Home Assistant](https://my.home-assistant.io/redirect/hacs_repository/?owner=hjs1702&repository=Smart-Tile-Designer&category=plugin)

1. Open the link above, or add `hjs1702/Smart-Tile-Designer` as a custom **Dashboard** repository in HACS / Marketplace.
2. Install the dashboard plugin.
3. Reload your browser, then open a dashboard and choose **Add card** > **Smart Tile Designer**.
4. If you manage dashboard resources manually, add the JavaScript resource as instructed by HACS / Marketplace.

The repository is not yet part of the default Marketplace catalog. Until accepted, users must add it as a custom repository.

## Quick start

1. Add the Smart Tile Designer card.
2. Choose a background image (optional).
3. Enter a tile name and select entities.
4. Drag labels in the editing canvas or fine-tune their X/Y positions.
5. Set tap actions and save the card.

## Configuration and compatibility

- New tiles default to the label **Name**.
- Existing saved tile configurations keep their values.
- Templates are stored in browser `localStorage`; they do not automatically sync across devices.
- Browser-installed fonts and Home Assistant versions can affect rendering.
- Full Home Assistant end-to-end validation has not been completed.

## Screenshots

Screenshots of the card picker and editor will be added after the public release is tested. No screenshots are included in this package.

## Feedback

Please use the [GitHub Issues page](https://github.com/hjs1702/Smart-Tile-Designer/issues) for bug reports and feature requests.

## Deutsch

Smart Tile Designer ist ein visueller Kacheleditor fuer Home Assistant. Er bietet Bildhintergruende, frei positionierbare Texte und Entitaeten, individuelle Schriftarten, Tippaktionen und lokale Designvorlagen. Installation ueber den obigen Link als benutzerdefiniertes Dashboard-Repository.
