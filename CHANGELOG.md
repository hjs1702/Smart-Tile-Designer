# Changelog

## [1.0.3]

### Added
- Background image zoom (100–300%) with X/Y positioning
- State-aware icons for the main entity and both additional entities
- Three entity display modes: Value only, Icon + value, Icon only
- Visibility toggles for all entities and free text
- Option to remove selected entities
- Toggleable center lines for the snap grid
- Explanatory help text for the tile tap action

### Changed
- Reorganized visual editor menus
- Improved German and English interface texts
- Native Home Assistant card border rendering
- Improved entity icon alignment
- Optimized Home Assistant media URL caching

### Fixed
- Entity displays appearing without a selected entity
- Entity selectors not refreshing after removing an entity
- Unnecessary media URL refreshes after unrelated configuration changes

## [1.0.2] - Media Resolver Stability Fix

### Fixed
- Prevented redundant media resolution requests during Home Assistant state updates.
- Fixed repeated image requests while another media resolution is already running.
- Added a 60-second retry cooldown after failed media resolution requests.
- Prevented unnecessary background image reloads on busy Home Assistant installations.

### Improved
- Improved media image stability on slow connections.
- Preserved automatic refresh of expiring media URLs.
- Applied the resolver improvements to both the dashboard card and visual editor.

### Compatibility
- Existing tile configurations remain compatible.
- No changes to saved media IDs or uploaded images.

## 1.0.1

- Fix Home Assistant media-browser backgrounds disappearing after signed URLs expire.
- Store media IDs, resolve signed URLs only at runtime, refresh periodically and on tab activation.
- Preserve stable uploaded image URLs.
- Update README installation instructions for Marketplace search, with custom repository as fallback.

## 1.0.0

First public release.
