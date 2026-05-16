# 📰 KUN.YANGILIKLAR - React News Website

Beautiful and modern news website built with React, Vite, and responsive CSS. Similar to kun.uz with full support for mobile devices.

## ✨ Features

- **Modern Design**: Beautiful gradient header and professional layout
- **Responsive**: Fully responsive design that works perfectly on all devices (desktop, tablet, mobile)
- **News Categories**: Siyosat, Iqtisodiyot, Sport, Texnologiya, and more
- **Search Functionality**: Real-time search to find articles by title or description
- **Article Details**: Click on any article to view full details
- **Trending Section**: Show trending topics on the sidebar
- **Newsletter Subscription**: Subscribe to news updates
- **Professional Footer**: Complete footer with links and contact information
- **Sticky Navigation**: Easy category navigation that stays visible while scrolling

## 🛠️ Tech Stack

- **React 18** - UI Framework
- **Vite** - Build tool and dev server
- **CSS3** - Responsive styling with CSS Grid and Flexbox
- **JavaScript ES6+** - Modern JavaScript

## 📦 Installation

1. Navigate to the project directory:
```bash
cd path/to/news
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173/`

## 🚀 Production Build

To create a production build:

```bash
npm run build
```

This generates optimized files in the `dist` folder that can be deployed to any web server.

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── App.jsx              # Main App component with state management
├── App.css              # Global styles
├── index.css            # Base CSS variables and resets
├── main.jsx             # React entry point
└── components/
    ├── Header.jsx       # Header with logo and search
    ├── Navigation.jsx   # Category navigation tabs
    ├── HeroSection.jsx  # Hero banner section
    ├── NewsGrid.jsx     # Main news grid and article detail view
    ├── NewsCard.jsx     # Individual news article card
    ├── Sidebar.jsx      # Right sidebar with trending and subscription
    ├── Footer.jsx       # Footer with links and info
    └── [component].css  # Component-specific styles
```

## 🎨 Customization

### Colors
Edit the CSS variables in `src/App.css`:
```css
:root {
  --primary-color: #dc2626;      /* Red - main color */
  --secondary-color: #1e40af;    /* Blue - gradient */
  --accent-color: #f59e0b;       /* Orange - highlights */
  --text-dark: #1f2937;          /* Dark gray - text */
  --text-light: #6b7280;         /* Light gray - secondary text */
  --bg-light: #f9fafb;           /* Very light gray - background */
  --bg-white: #ffffff;           /* White - cards */
  --border-color: #e5e7eb;       /* Light border */
}
```

### Add New Articles
Edit the `allNews` array in `src/App.jsx`:
```javascript
const allNews = [
  {
    id: 1,
    title: "Article Title",
    description: "Short description",
    category: "Category Name",
    image: "https://image-url.jpg",
    date: "2024-05-16",
    content: "Full article content",
    author: "Author Name"
  },
  // ... more articles
];
```

### Add New Categories
Update the `categories` array in `src/App.jsx`:
```javascript
const categories = [
  'Barcha yangiliklar',
  'New Category',
  // ... other categories
];
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## 🔄 Hot Module Replacement

The development server supports HMR. Changes to components will be reflected instantly in the browser without full page reload.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🌐 Deployment

### Deploy to Netlify
1. Build the project: `npm run build`
2. Connect your GitHub repository to Netlify
3. Set build command to `npm run build`
4. Set publish directory to `dist`

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to GitHub Pages
1. Update `vite.config.js` with your repository URL
2. Run: `npm run build`
3. Push the `dist` folder to your GitHub Pages branch

## 🐛 Troubleshooting

**Port 5173 already in use?**
```bash
npm run dev -- --port 3000
```

**Images not loading?**
Replace the Unsplash URLs in `App.jsx` with your own image URLs or use local images.

**Search not working?**
Check that article titles and descriptions contain the search terms you're using (case-insensitive).

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created with ❤️ for O'zbekiston

---

**Enjoy building your news website! 🚀**

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
