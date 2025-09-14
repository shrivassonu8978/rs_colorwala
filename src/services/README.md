# Image Slider Setup Guide

## Overview
This image slider uses local wall painting images from your `public/homePageSlider/` folder and displays them in a responsive carousel on your homepage.

## Features
- ✅ Responsive design (works on all screen sizes)
- ✅ Auto-play functionality with smooth transitions
- ✅ Navigation arrows and dot indicators
- ✅ Keyboard navigation (arrow keys)
- ✅ Fade transition effects
- ✅ Preloads images for smooth performance
- ✅ Fallback images if API fails
- ✅ Lightweight and fast loading

## Setup Instructions

### Local Images Setup (Recommended)
1. Create a folder called `homePageSlider` in your `public` directory
2. Add your wall painting images with these exact names:
   - `slider1.jpg`
   - `slider2.jpg`
   - `slider3.jpg`
   - `slider4.jpg`
   - `slider5.jpg`
   - `slider6.jpg`
   - `slider7.jpg` (optional)
   - `slider8.jpg` (optional)

### Image Requirements
- **Format**: JPG, PNG, or WebP
- **Resolution**: 1920x1080 (Full HD) or higher
- **Aspect Ratio**: 16:9 (landscape)
- **File Size**: Under 2MB per image
- **Quality**: High-quality wall painting images

### Folder Structure
```
public/
└── homePageSlider/
    ├── slider1.jpg
    ├── slider2.jpg
    ├── slider3.jpg
    ├── slider4.jpg
    ├── slider5.jpg
    └── slider6.jpg
```

### Fallback Mode
If no local images are found, the slider will automatically use high-quality fallback images. No setup required!

## Usage

The image slider is already integrated into your homepage. It will:
- Automatically load your local wall painting images
- Display them in a rotating carousel
- Show your existing homepage content as an overlay
- Work seamlessly with your current design
- Fall back to external images if local images are not found

## Customization

### Change Number of Images
In `src/pages/homepage/components/HeroSection.jsx`:
```javascript
const fetchedImages = await getLocalImages(8); // Change 6 to desired number
```

### Change Auto-play Speed
In `src/pages/homepage/components/HeroSection.jsx`:
```javascript
<ImageSlider
  autoPlayInterval={3000} // Change from 5000ms to 3000ms
  // ... other props
/>
```

### Disable Auto-play
In `src/pages/homepage/components/HeroSection.jsx`:
```javascript
<ImageSlider
  autoPlay={false} // Disable auto-play
  // ... other props
/>
```

### Change Image Categories
In `src/services/imageService.js`, modify the search queries:
```javascript
// For interior painting
const fetchedImages = await getPaintingImagesByCategory('interior', 6);

// For exterior painting
const fetchedImages = await getPaintingImagesByCategory('exterior', 6);
```

## Troubleshooting

### Images Not Loading
1. Check your internet connection
2. Verify API keys are correct
3. Check browser console for errors
4. The slider will automatically use fallback images if APIs fail

### Performance Issues
1. The slider preloads images for smooth transitions
2. Images are optimized for web (1920x1080 resolution)
3. Lazy loading is implemented for better performance

### Styling Issues
1. All text is styled with white color and drop shadows for visibility over images
2. Buttons have been updated with white/transparent styling
3. The overlay ensures text readability

## File Structure
```
src/
├── components/
│   └── ImageSlider.jsx          # Main slider component
├── services/
│   ├── imageService.js          # Image fetching service
│   └── README.md               # This guide
└── pages/homepage/components/
    └── HeroSection.jsx         # Updated homepage hero section
```

## Support
If you encounter any issues:
1. Check the browser console for error messages
2. Ensure all files are properly saved
3. Verify API keys are correctly set
4. The fallback images will always work as a backup

The slider is designed to be robust and will gracefully handle any API failures by falling back to high-quality static images.
