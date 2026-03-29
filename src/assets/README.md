# Assets Folder - Image Replacement Guide

Welcome! This folder is where you can place your own food images to replace the placeholder images currently used on the website.

## Current Placeholder Images

The website currently uses stock images from Unsplash for the following sections:

### Menu Items
1. **Samoosas** - Replace with your samoosas photo
2. **Moons** - Replace with your moons photo
3. **Mini Pizzas** - Replace with your mini pizzas photo
4. **Mini Subs & Fish Cakes** - Replace with your subs/fish cakes photo
5. **Pies** - Replace with your pies photo
6. **Patha Pies & Rolls** - Replace with your patha items photo
7. **Mini Croissants** - Replace with your croissants photo
8. **Pickles/Achaar** - Replace with your pickles photo
9. **Iftaar Boxes** - Replace with your iftaar box photo
10. **Custom Platters** - Replace with your platter photo
11. **Cupcakes & Desserts** - Replace with your cupcakes photo
12. **Milk Tarts** - Replace with your milk tart photo
13. **Cinnamon Rolls** - Replace with your cinnamon rolls photo
14. **Falooda** - Replace with your falooda photo

### Other Images
- **Hero Section** - Main banner image showing your food/kitchen
- **Social Media** - Consider adding your logo here

## How to Replace Images

### Option 1: Using Relative Paths (Recommended)
1. Place your images in this `/src/assets` folder
2. Name them descriptively (e.g., `samoosas.jpg`, `cinnamon-rolls.jpg`)
3. Update the image imports in the component files:
   - `/src/app/components/Menu.tsx` - Contains all menu section images
   - `/src/app/components/Hero.tsx` - Contains the main hero image

Example:
```tsx
// Change from:
image: "https://images.unsplash.com/..."

// To:
import samoosasImg from "../../assets/samoosas.jpg";
// Then use:
image: samoosasImg
```

### Option 2: Direct URL Replacement
Simply replace the Unsplash URLs in the code with your image URLs.

## Image Recommendations

For best results:
- **Format**: JPG or PNG
- **Size**: 1080px width or larger
- **Aspect Ratio**: Square (1:1) or landscape (4:3 or 16:9)
- **File Size**: Keep under 500KB for fast loading
- **Quality**: High-resolution photos with good lighting
- **Tips**: 
  - Take photos from slightly above the food
  - Use natural lighting when possible
  - Style your food nicely on clean plates/surfaces
  - Use props like garnish or decorative elements

## Need Help?

If you need help replacing the images, just reach out! The placeholder images will work fine until you're ready to add your own photos.

---

**Note**: This is a placeholder folder. Once you add your images, you can delete this README file.
