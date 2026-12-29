# Smart Tile Designer v1.0.1

Fixes a background image issue identified during HACS catalog review.

- Media-browser selections now persist their media ID, not an expiring signed URL.
- Display URLs are resolved at runtime and refreshed on a timer and when the tab becomes active.
- Home Assistant uploaded images (`/api/image/serve/...`) remain unchanged.
- README now recommends Marketplace search first, custom repository as fallback.

Existing cards with a saved `image_media_id` can use the new behavior. Cards with only an old signed URL and no media ID must select the media image again.
