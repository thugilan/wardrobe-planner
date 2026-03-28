# 🎨 Wardrobe Outfit Planner - Nano Banana Edition

A vibrant wardrobe outfit planner with a fun Nano Banana theme! Upload one image of your wardrobe and get instant outfit suggestions with visual highlighting and virtual try-on features.

## ✨ Key Features

### 🎯 What's New!
- **Single Image Upload**: Upload ONE photo of your hanging or folded clothes
- **Auto-Navigation**: Automatically moves to suggestions after upload
- **Item Highlighting**: Yellow pulsing borders point to specific clothes in your wardrobe
- **Virtual Try-On**: See outfits on a mannequin/dummy model
- **Nano Banana Theme**: Vibrant yellow (#FFD93D) and black (#1A1A1D) color scheme
- **Emoji-Rich Interface**: Fun, modern UI with emojis throughout

### 📸 Wardrobe Management
- Upload a single image of your entire wardrobe (hanging or folded)
- Supports JPG, PNG, WEBP (up to 10MB)
- Instant preview with overlay actions
- Auto-generates suggestions immediately after upload

### ✨ Outfit Suggestions
- Analyzes your wardrobe image
- Creates multiple outfit combinations
- **Visual highlighting** shows exactly which items to wear
- Animated yellow borders point to specific clothing pieces
- Save favorites to collections

### 👔 Virtual Try-On
- Interactive mannequin display (like store dolls)
- See how outfits look when worn together
- Color-coded clothing layers
- Easy outfit switching
- SVG-based mannequin for smooth rendering

### 💾 Collections & Calendar
- Save favorite outfit combinations
- Plan outfits for specific dates
- Visual calendar with outfit previews
- Track what you've worn

## 🚀 Quick Start

### 1. Open the App
Double-click `index.html` or run `start-server.bat`

### 2. Select Your Gender
Choose "Men" or "Women" on the landing page

### 3. Upload Your Wardrobe
📸 Take ONE photo of your wardrobe:
- Hanging clothes in your closet
- Folded clothes on your bed
- Clothes laid out together

Upload it and watch the magic happen!

### 4. View Suggestions
The app automatically:
- Navigates to the Suggestions page
- Analyzes your wardrobe
- Generates outfit combinations
- Highlights specific items with yellow borders

### 5. Try On Outfits
Scroll down to see the **Virtual Try-On** section:
- Click on any outfit to see it on the mannequin
- Mix and match different combinations
- Visualize how clothes look together

## 🎨 Design Features

### Nano Banana Color Scheme
- **Primary Yellow**: `#FFD93D` - Vibrant, energetic
- **Secondary Black**: `#1A1A1D` - Bold, modern
- **Accent Purple**: `#6C63FF` - Playful touch
- **Background**: Light yellow gradients

### Visual Effects
- ✨ Pulsing yellow highlights on outfit items
- 🌟 Glowing shadows on interactive elements
- 🎯 Smooth animations and transitions
- 💫 Hover effects with scale transforms

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300-800 for variety
- **Emojis**: Throughout the interface for fun

## 📱 How It Works

### Upload Flow
```
1. User uploads wardrobe image
   ↓
2. Image is stored locally
   ↓
3. Auto-navigate to Suggestions
   ↓
4. System analyzes the image
   ↓
5. Generates outfit combinations
   ↓
6. Highlights specific items
   ↓
7. Shows virtual try-on
```

### Item Highlighting
When you click "View Details" on a suggestion:
- The wardrobe image appears
- Yellow animated borders highlight the exact items
- Top wear and bottom wear are clearly marked
- Pulsing animation draws attention to the items

### Virtual Try-On
- Simple gray mannequin (like store displays)
- Colored clothing layers overlay the mannequin
- Top section shows shirt/jacket color
- Bottom section shows pants/skirt color
- Click different outfits to change the mannequin's clothes

## 🔧 Technical Details

### Single Image Processing
Instead of uploading multiple individual items, the app:
1. Accepts one comprehensive wardrobe photo
2. Identifies different clothing items
3. Creates virtual "regions" for each item
4. Highlights these regions when suggesting outfits

### Highlighting System
```javascript
{
    topPosition: { 
        top: '15%',    // Position from top
        left: '25%',   // Position from left
        width: '50%',  // Width of highlight
        height: '25%'  // Height of highlight
    },
    bottomPosition: { ... }
}
```

### Mannequin Rendering
- SVG-based for crisp display
- Layered approach (base + clothing)
- Dynamic color application
- Smooth transitions between outfits

## 💡 Tips for Best Results

### Taking Your Wardrobe Photo
✅ **DO:**
- Use good lighting
- Spread clothes out so they're visible
- Include variety (tops, bottoms, accessories)
- Take photo from straight-on angle

❌ **DON'T:**
- Use blurry photos
- Overlap clothes too much
- Include too much background
- Use photos with poor lighting

### Getting Better Suggestions
- Upload a clear, well-lit image
- Include at least 5-10 clothing items
- Mix casual and formal pieces
- Include different colors

## 🎯 Features Breakdown

### Landing Page
- Vibrant yellow and black theme
- Gender selection with hover effects
- Smooth card animations
- Gradient background

### Wardrobe Page
- Single image upload area
- Yellow dashed border
- Drag and drop support
- Instant preview
- Auto-navigation to suggestions

### Suggestions Page
- Grid of outfit cards
- Wardrobe image with highlights
- Pulsing yellow borders
- Save and view details buttons
- Virtual try-on section below

### Virtual Try-On
- Mannequin display
- Outfit selector cards
- Color swatches
- Interactive clothing layers
- Real-time outfit changes

### Collections
- Saved outfits grid
- Same highlighting system
- Remove functionality
- Quick access to favorites

### Calendar
- Month view
- Color-coded outfit previews
- Today highlighting
- Easy outfit assignment

## 🔐 Data Storage

All data is stored locally in your browser:
- Wardrobe image (base64 encoded)
- Saved collections
- Calendar entries
- Gender preference
- API key (if provided)

**Note**: Data persists across sessions but is device-specific.

## 🌟 What Makes This Special

1. **Single Image Approach**: No need to photograph each item individually
2. **Visual Highlighting**: See exactly which clothes to wear
3. **Virtual Try-On**: Visualize outfits on a mannequin
4. **Nano Banana Theme**: Fun, energetic, modern design
5. **Auto-Flow**: Seamless experience from upload to suggestions
6. **Emoji-Rich**: Playful, approachable interface

## 🚧 Future Enhancements

- [ ] Advanced item detection
- [ ] Weather-based outfit recommendations
- [ ] Style preferences and filters
- [ ] Social sharing features
- [ ] Multiple wardrobe images support
- [ ] Outfit rating system

<!-- API section removed -->

## 🎨 Color Reference

```css
--color-primary: #FFD93D;        /* Nano Banana Yellow */
--color-primary-light: #FFE66D;  /* Light Yellow */
--color-primary-dark: #F4C430;   /* Dark Yellow */
--color-secondary: #1A1A1D;      /* Deep Black */
--color-accent: #6C63FF;         /* Purple Accent */
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎉 Have Fun!

This app is designed to make outfit planning fun and easy. The Nano Banana theme brings energy and playfulness to your daily fashion choices!

---

**Made with 💛 and lots of ☕**

*Upload your wardrobe, get instant suggestions, and look amazing every day!*
