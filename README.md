# Smart Tile Designer

Visual no-code dashboard tile editor for Home Assistant.

## Installation

1. Search for **Smart Tile Designer** in HACS / Home Assistant Marketplace under Dashboard plugins.
2. Install it, refresh the browser and add **Smart Tile Designer** as a dashboard card.
3. If it is not yet listed in your catalog, add `hjs1702/Smart-Tile-Designer` as a custom Dashboard repository, then install it.

## Features

- Drag-and-drop editor with optional snap grid
- Background image from media browser, uploaded image, entity picture or URL
- Name, free text, main entity and two additional entities
- Individual fonts, sizes, colors, backgrounds and text shadows
- Tap actions, navigation and reusable local templates
- German and English user interface

## What's New in Version 1.0.3

### Improved Visual Editor

- Reorganized settings with a clearer menu structure
- Optional snap grid with adjustable spacing
- Toggleable center lines for precise positioning
- Improved live preview

### Background Images

- Background image zoom from 100% to 300%
- Adjustable image positioning using X and Y
- Improved Home Assistant media caching
- Support for entity pictures, media files and image URLs

### Entity Display

- State-aware icons for the main entity and both additional entities
- Three display modes: Value only, Icon + value, Icon only
- Independent visibility controls for all three entities
- Option to remove previously selected entities
- Improved icon alignment

### Customization

- Visibility toggle for free text
- Customizable text shadows, fonts and colors
- Native Home Assistant card borders
- Improved German and English interface texts

### Compatibility

- Existing tile configurations remain supported
- No changes required to existing dashboard YAML

## Media Images

For media-browser images, the card saves the permanent `image_media_id`, resolves the display URL at runtime and refreshes it periodically and when the tab becomes active.

The temporary signed URL is kept only in memory.

Uploaded images using `/api/image/serve/...` retain their stable URL.

Previously saved media cards with `image_media_id` will use that ID instead of an expired stored URL.

A card that has only an old signed URL and no media ID needs its image selected again.

## Notes

- Templates are stored locally in the browser and do not synchronize across devices.
- Test updates on a copy of your dashboard before deploying broadly.

## Screenshots

### Visual Editor

![Smart Tile Designer Visual Editor](smart-tile-editor.png)
