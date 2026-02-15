# Assets Folder

This folder contains static assets for the Bellcorp Event Portal frontend application.

## Current Assets

### Images
- Event placeholder images are sourced from `https://via.placeholder.com/` during development
- These can be replaced with actual event images once available

### Usage

To use local images instead of placeholders:

1. Place image files in this directory (e.g., `event-1.jpg`, `event-2.jpg`)
2. Update the seed.js file in the backend to reference local images:
   ```javascript
   image: '/event-1.jpg',  // Reference from public folder
   ```
3. Place images in `public/` folder instead for proper serving

## Recommended Structure

```
frontend/
├── public/
│   └── images/
│       ├── event-1.jpg
│       ├── event-2.jpg
│       └── ...
├── src/
│   └── assets/
│       ├── icons/
│       ├── logos/
│       └── README.md (this file)
```

## Asset Types

- **Event Images**: 400x200px minimum (used in EventCard component)
- **Icons**: SVG or PNG format for UI elements
- **Logos**: Bellcorp branding assets

## Notes

- Keep image file sizes optimized (< 100KB per image)
- Use descriptive filenames
- Maintain a 2:1 aspect ratio for event images
