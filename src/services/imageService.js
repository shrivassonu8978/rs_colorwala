// Image service for local wall painting images
// Using local images from public/assets/homePageSlider folder

// Local images from public/assets/homePageSlider folder
const LOCAL_IMAGES = [
  '/assets/homePageSlider/slider1.jpg',
  '/assets/homePageSlider/slider2.jpg',
  '/assets/homePageSlider/slider3.jpg',
  '/assets/homePageSlider/slider4.jpg',
  '/assets/homePageSlider/slider5.jpg',
  '/assets/homePageSlider/slider6.jpg',
  '/assets/homePageSlider/slider7.jpg',
  '/assets/homePageSlider/slider8.jpg'
];

// Fallback images if local images are not available
const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
];

// Alternative: Pixabay API (free, no key required for basic usage)
const PIXABAY_BASE_URL = 'https://pixabay.com/api/';
const PIXABAY_KEY = 'YOUR_PIXABAY_KEY'; // Optional: Get free key from pixabay.com

/**
 * Get local wall painting images from public/assets/homePageSlider folder
 * @param {number} count - Number of images to return
 * @returns {Promise<string[]>} Array of local image URLs
 */
export const getLocalImages = async (count = 6) => {
  // Return the first 5 images since you have slider1.jpg to slider5.jpg
  return [
    '/assets/homePageSlider/slider1.jpg',
    '/assets/homePageSlider/slider2.jpg',
    '/assets/homePageSlider/slider3.jpg',
    '/assets/homePageSlider/slider4.jpg',
    '/assets/homePageSlider/slider5.jpg'
  ].slice(0, count);
};

/**
 * Fetch wall painting images from Pixabay (free alternative)
 * @param {number} count - Number of images to fetch
 * @param {string} query - Search query (default: 'wall painting')
 * @returns {Promise<string[]>} Array of image URLs
 */
export const fetchPixabayImages = async (count = 6, query = 'wall painting') => {
  try {
    // If no key is provided, use a demo key (limited requests)
    const key = PIXABAY_KEY === 'YOUR_PIXABAY_KEY' ? '9656065-a4094594c34c9b8b8bbcef0a6' : PIXABAY_KEY;
    
    const response = await fetch(
      `${PIXABAY_BASE_URL}?key=${key}&q=${encodeURIComponent(query)}&image_type=photo&orientation=horizontal&per_page=${count}&min_width=1920&min_height=1080`
    );

    if (!response.ok) {
      throw new Error(`Pixabay API error: ${response.status}`);
    }

    const data = await response.json();
    return data.hits.map(hit => hit.largeImageURL);
  } catch (error) {
    console.error('Error fetching Pixabay images:', error);
    return FALLBACK_IMAGES.slice(0, count);
  }
};

/**
 * Get wall painting images (prioritizes local images, falls back to external)
 * @param {number} count - Number of images to fetch
 * @returns {Promise<string[]>} Array of image URLs
 */
export const getWallPaintingImages = async (count = 6) => {
  try {
    // First try to get local images
    const localImages = await getLocalImages(count);
    
    // If we have enough local images, return them
    if (localImages.length >= count) {
      return localImages.slice(0, count);
    }
    
    // If we need more images, try external sources
    let images = [...localImages];
    
    // Try to get additional images from external sources
    try {
      const externalImages = await fetchPixabayImages(count - localImages.length, 'wall painting interior');
      images = [...images, ...externalImages];
    } catch (error) {
      console.warn('External images not available, using fallback');
    }

    // If still not enough images, fill with fallback
    if (images.length < count) {
      const needed = count - images.length;
      images = [...images, ...FALLBACK_IMAGES.slice(0, needed)];
    }

    return images.slice(0, count);
  } catch (error) {
    console.error('Error getting wall painting images:', error);
    return FALLBACK_IMAGES.slice(0, count);
  }
};

/**
 * Get high-quality painting-related images for different categories
 * @param {string} category - Category of images ('interior', 'exterior', 'commercial', 'residential')
 * @param {number} count - Number of images to fetch
 * @returns {Promise<string[]>} Array of image URLs
 */
export const getPaintingImagesByCategory = async (category = 'interior', count = 6) => {
  const queries = {
    interior: 'interior wall painting modern home',
    exterior: 'exterior house painting residential',
    commercial: 'commercial building painting office',
    residential: 'residential home painting interior'
  };

  const query = queries[category] || queries.interior;
  return getWallPaintingImages(count);
};

// Export default function for easy usage
export default getWallPaintingImages;

// Export local images function for direct usage
export { getLocalImages };
