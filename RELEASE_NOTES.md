# Smart Tile Designer 1.0.3

This release introduces an improved visual editor, enhanced entity displays, background image zoom, and several usability and stability improvements.

## New Features

### Improved Visual Editor
- Reorganized settings into clearer, expandable sections
- Improved menu structure and configuration workflow
- Optional snap grid with adjustable spacing
- Toggleable center lines for precise positioning

### Background Images
- Added background image zoom from 100% to 300%
- Added adjustable image positioning using X and Y
- Improved background image controls
- Added explanatory help texts

### Entity Display
- Added state-aware icons for the main entity and both additional entities
- Added three display modes:
  - Value only
  - Icon + value
  - Icon only
- Added independent visibility controls for all three entities
- Added the ability to remove previously selected entities
- Improved vertical icon alignment

### Customization
- Added a visibility toggle for free text
- Improved configuration defaults
- Improved German and English interface texts
- Added explanatory text for the tile tap action

## Improvements and Fixes

### Media Handling
- Improved Home Assistant media URL caching
- Reduced unnecessary media URL refresh requests
- Preserved cached media URLs when unrelated settings change
- Maintained retry cooldown handling for media errors

### Visual Improvements
- Improved card border rendering using native Home Assistant styling
- Improved consistency between the editor preview and dashboard cards
- Preserved existing customization options

### Bug Fixes
- Fixed entity displays appearing without a selected entity
- Fixed removing entities from the configuration editor
- Fixed entity selectors not refreshing after removing an entity
- Improved state-aware icon updates

## Compatibility

- Existing tile configurations remain supported
- No changes required to existing dashboard YAML
- Compatible with the visual Home Assistant dashboard editor

## Installation and Updates

Install or update Smart Tile Designer through HACS / Home Assistant Marketplace.

For manual installations, replace the existing `smart-tile-card.js` file and reload the browser.

## Notes

This release focuses on usability, visual consistency, and stability while preserving existing card configurations.
