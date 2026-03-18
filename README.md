# Atomik Growth Website - Setup & Preview Guide

## 📋 Project Structure
```
atomikgrowth website/
├── index.html              # Home page
├── podcasting.html         # Podcasting service page
├── Style.css              # Main stylesheet
├── podcasting.css         # Podcasting page styles
├── script.js              # JavaScript functionality
├── .env                   # Environment configuration
├── .env.example           # Example environment file
├── assets/                # Images and media files
└── README.md             # This file
```

## 🚀 Quick Start - Local Preview

### Option 1: Using Python (Recommended)
```bash
cd "d:\usman vibe coding\atomikgrowth website"

# Python 3.x
python -m http.server 5500

# Python 2.x
python -m SimpleHTTPServer 5500
```

Then open: **http://localhost:5500**

### Option 2: Using Node.js HTTP Server
```bash
# Install global http-server (one time)
npm install -g http-server

# Run in project directory
cd "d:\usman vibe coding\atomikgrowth website"
http-server -p 5500
```

Then open: **http://localhost:5500**

### Option 3: Using VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Click "Open with Live Server"
4. Site opens at: **http://127.0.0.1:5500**

## 🔗 Navigation Links
✅ **Home** → `index.html`
✅ **Services > Podcasting** → `podcasting.html`
✅ **Services > Launch Videos** → `launch-videos.html` (create this)
✅ **Services > X Virality** → `x-virality.html` (create this)
✅ **Services > Clipping** → `clipping.html` (create this)
✅ **Case Studies** → `case-studies.html` (create this)
✅ **Blog** → `blog.html` (create this)
✅ **Contact** → `contact.html` (create this)
✅ **Book A Call** → `contact.html` (create this)

## 📱 File Details

### index.html
- Homepage with hero section
- Navigation bar with dropdown menu
- Mobile responsive menu
- Footer with links

### podcasting.html
- Podcasting service details
- Hero section specific to podcasting
- "What We Offer" section with image carousel
- Featured case study section
- Footer with company info

### Style.css
- Global styles for navbar, footer, buttons
- Responsive design utilities
- Color scheme and typography

### podcasting.css
- Page-specific styles for podcasting.html
- Video grid layouts
- Case study section styling
- Offer section interactive styles

### script.js
- Offer section carousel functionality
- Mobile menu toggle
- Dropdown interactions
- Counter animations

## 🎨 Features

### Implemented ✅
- Responsive navigation with dropdown menus
- Mobile hamburger menu
- Interactive offer section with image carousel
- Case study featured section
- Video grid layouts
- Footer with consistent branding

### To Create 📝
- `launch-videos.html`
- `x-virality.html`
- `clipping.html`
- `case-studies.html`
- `blog.html`
- `contact.html`

## 🌐 Deployment Options

### Option 1: GitHub Pages
```bash
# Create GitHub repo
# Push files to main branch
# Enable GitHub Pages in repo settings
# Access at: https://username.github.io/atomikgrowth/
```

### Option 2: Netlify
```bash
# Drag and drop the project folder
# Automatic deployment and CDN
# Free SSL certificate
# Access at: https://your-site.netlify.app
```

### Option 3: Vercel
```bash
# Connect GitHub repo
# Auto-deploys on push
# Access at: https://your-site.vercel.app
```

### Option 4: Custom Server
- Upload to web hosting (Hostinger, Bluehost, etc.)
- Access via custom domain

## 🔧 Environment Variables (.env)
The `.env` file contains:
- `SITE_URL`: Local development URL
- `COMPANY_PHONE`: Contact information
- `COMPANY_EMAIL`: Contact email
- `COMPANY_LOCATION`: Office location
- Social media URLs

## 📝 Notes
- All files use relative paths for linking
- Images hosted on Postimages CDN
- Bootstrap 5.3.3 for responsive grid
- Custom fonts: Cormorant Garamond & DM Sans
- Mobile-first responsive design

## ✨ Next Steps
1. Set up local server (use Option 1-3 above)
2. Test all navigation links
3. Create remaining service pages
4. Deploy to production
5. Set up custom domain

---

**Last Updated:** January 31, 2026
**Version:** 1.0
