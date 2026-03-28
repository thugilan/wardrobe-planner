# Wardrobe Outfit Planner - Project Structure

## 📁 File Organization

```
wardrobe-planner/
│
├── index.html                    # Main HTML file with all page sections
├── styles.css                    # Complete CSS with professional muted color palette
├── app.js                        # JavaScript application logic (currently with curated combinations)
│
├── start-server.bat              # Windows batch file to start local server
├── README.md                     # Comprehensive documentation
└── QUICKSTART.md                 # Quick start guide for users
```

## 🎨 Design System

### Color Palette (Muted & Professional)
- **Primary**: `#5B6B7A` (Blue-Gray)
- **Secondary**: `#8B9A9E` (Soft Gray)
- **Accent**: `#9B8B7E` (Beige)
- **Background**: `#F8F9FA` (Light Gray)
- **Surface**: `#FFFFFF` (White)
- **Text Primary**: `#2C3E50` (Dark Blue-Gray)
- **Text Secondary**: `#6B7C8C` (Medium Gray)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Sizes**: Responsive scale from 0.75rem to 2.5rem

### Spacing System
- **XS**: 0.5rem (8px)
- **SM**: 0.75rem (12px)
- **MD**: 1rem (16px)
- **LG**: 1.5rem (24px)
- **XL**: 2rem (32px)
- **2XL**: 3rem (48px)
- **3XL**: 4rem (64px)

### Border Radius
- **SM**: 0.375rem
- **MD**: 0.5rem
- **LG**: 0.75rem
- **XL**: 1rem
- **Full**: 9999px (circular)

## 🔧 Technical Stack

### Frontend
- **HTML5**: Semantic markup, SEO optimized
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **JavaScript (ES6+)**: Modular architecture, async/await

### Storage
- **LocalStorage**: Client-side data persistence
  - Wardrobe items
  - Collections
  - Calendar entries
  - User preferences
  - User preferences

### Suggestions System
- Rule-based outfit suggestions
- Vision-focused item identification
- Pre-defined style combinations

## 📱 Features Breakdown

### 1. Landing Page
- Gender selection (Men/Women)
- Smooth animations
- Professional hero section
- Responsive cards

### 2. Wardrobe Management
- Drag & drop file upload
- Image preview grid
- Delete functionality
- Persistent storage
- Support for JPG, PNG, WEBP (max 5MB)

### 3. Outfit Suggestions
- Rule-based generation
- Visual outfit representation
- Color-coded top/bottom sections
- Save to collections

### 4. Collections
- View saved outfits
- Remove unwanted items
- Add to calendar
- Empty state handling

### 5. Calendar
- Month navigation
- Visual outfit previews
- Assign/remove outfits
- Today highlighting
- Date selection modal

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Breakpoints:
  - Desktop: 1280px max-width
  - Tablet: 768px
  - Mobile: 480px
- Hamburger menu on mobile
- Adaptive grid layouts

### Animations & Transitions
- Smooth page transitions (250ms)
- Hover effects on interactive elements
- Loading states
- Modal animations
- Micro-interactions

### User Experience
- Intuitive navigation
- Clear visual hierarchy
- Helpful empty states
- Error handling
- Loading indicators
- Confirmation dialogs

## 🔐 Data Privacy

- All data stored locally
- No external data transmission (except API calls)
- API key stored in browser localStorage
- No user tracking
- No cookies

## 🚀 Performance

### Optimizations
- Minimal dependencies (no frameworks)
- Efficient CSS with custom properties
- Lazy loading for images
- LocalStorage for instant data access
- Optimized animations (GPU-accelerated)

### File Sizes
- HTML: ~8KB
- CSS: ~15KB
- JavaScript: ~12KB
- **Total**: ~35KB (excluding images)

## 📊 Browser Support

| Browser | Minimum Version |
|---------|----------------|
| Chrome  | 90+            |
| Firefox | 88+            |
| Safari  | 14+            |
| Edge    | 90+            |

## 🔄 State Management

```javascript
state = {
    selectedGender: null,      // 'men' | 'women'
    wardrobeItems: [],         // Array of uploaded items
    suggestions: [],           // Generated suggestions
    collections: [],           // Saved favorite outfits
    calendar: {},              // Date -> outfit mapping
    currentMonth: Date         // Calendar view state
}
```

## 🎨 Component Architecture

### Modular JavaScript Structure
```
navigation
├── init()
└── navigateTo()

landing
├── init()
└── gender selection

wardrobe
├── init()
├── handleFiles()
├── removeItem()
└── render()

suggestions
├── init()
├── generate()
├── saveToCollection()
├── viewDetails()
└── render()

collections
├── init()
├── remove()
└── render()

calendar
├── init()
├── addOutfit()
├── selectDate()
├── assignOutfit()
├── removeOutfit()
└── render()

modal
├── show()
├── hide()
└── init()

utils
├── generateId()
├── formatDate()
├── saveToLocalStorage()
└── loadFromLocalStorage()
```

<!-- API integration steps removed -->

## 🎓 Learning Resources

- [Google Gemini API Docs](https://ai.google.dev/docs)
- [Inter Font](https://fonts.google.com/specimen/Inter)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [LocalStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

---

**Built with ❤️ for smart fashion planning**
