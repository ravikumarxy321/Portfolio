# Ravi Kumar - Portfolio Website

A modern, responsive personal portfolio website featuring a dark cyberpunk theme with neon blue/purple accents. Built for Computer Science Engineering students showcasing AI, ML, and Robotics projects.

## 🚀 Features

- **Modern Dark Theme**: Cyberpunk-inspired design with neon blue/purple gradient accents
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Intersection Observer API for scroll-triggered animations
- **Interactive Elements**: Animated skill bars, counters, and hover effects
- **Performance Optimized**: Lazy loading, efficient animations, and clean code
- **SEO Friendly**: Proper meta tags and semantic HTML structure
- **Accessible**: ARIA labels, keyboard navigation, and skip links

## 📁 Project Structure

```
portfolio/
│
├── index.html          # Main HTML file
├── styles.css          # CSS stylesheet with all styling
├── script.js           # JavaScript for interactions and animations
└── README.md           # This file
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript (ES6+)**: Vanilla JS for all interactions
- **Google Fonts**: Orbitron and Rajdhani font families
- **Font Awesome**: Icon library (v6.4.0)

## 📦 Installation & Deployment

### Option 1: GitHub Pages (Recommended)

1. **Create a GitHub repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio website"
   ```

2. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository settings
   - Navigate to "Pages" section
   - Select "main" branch as source
   - Save and wait for deployment
   - Your site will be live at: `https://YOUR_USERNAME.github.io/portfolio/`

### Option 2: Netlify

1. **Sign up** at [netlify.com](https://www.netlify.com)
2. **Drag and drop** your project folder
3. **Done!** Your site is live instantly

### Option 3: Vercel

1. **Sign up** at [vercel.com](https://vercel.com)
2. **Import** your GitHub repository
3. **Deploy** automatically

### Option 4: Local Development

Simply open `index.html` in your web browser:
```bash
open index.html
# or
start index.html
# or double-click the file
```

## ✏️ Customization Guide

### 1. Personal Information

**Update Hero Section** (`index.html` lines 60-90):
```html
<h1 class="hero-title">
    <span class="title-name">Your Name</span>
</h1>
<h2 class="hero-subtitle">
    <span class="subtitle-item">Your Title</span>
</h2>
```

**Update About Section** (lines 150-180):
- Modify paragraphs with your story
- Update stats numbers with your actual data

**Update Contact Information** (lines 450-470):
```html
<a href="mailto:ravikumarxy321@gmail.com.com">
<a href="https://linkedin.com/in/ravikumarxy321">
<a href="https://github.com/ravikumarxy321">
```

### 2. Profile Image

Replace the placeholder avatar URL in line 95:
```html
<img src="your-image-url.jpg" alt="Your Name">
```

Options:
- Upload your photo to the repository
- Use an image hosting service (Imgur, Cloudinary)
- Keep the generated avatar (customize seed parameter)

### 3. Projects

**Update project cards** (lines 320-430):
```html
<div class="project-card">
    <div class="project-image">
        <img src="project-image-url.jpg" alt="Project Name">
    </div>
    <h3 class="project-title">Your Project Name</h3>
    <p class="project-description">Your project description</p>
    <div class="project-tech">
        <span class="tech-tag">Tech 1</span>
        <span class="tech-tag">Tech 2</span>
    </div>
</div>
```

### 4. Skills

**Update skill percentages** (`index.html` lines 230-290):
```html
<div class="skill-progress" data-progress="85"></div>
```

### 5. Colors

**Customize color scheme** (`styles.css` lines 5-15):
```css
:root {
    --color-neon-blue: #00f3ff;      /* Change primary accent */
    --color-neon-purple: #b026ff;    /* Change secondary accent */
    --color-bg-primary: #0a0e1a;     /* Change background */
}
```

### 6. Fonts

**Change fonts** (`index.html` line 18):
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap">
```

Then update CSS variables:
```css
:root {
    --font-primary: 'YourFont', sans-serif;
}
```

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## 🎨 Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Neon Blue | `#00f3ff` | Primary accent, links, highlights |
| Neon Purple | `#b026ff` | Secondary accent, gradients |
| Dark Background | `#0a0e1a` | Primary background |
| Secondary BG | `#0f1624` | Card backgrounds |
| Text Primary | `#e2e8f0` | Main text color |
| Text Secondary | `#94a3b8` | Secondary text |

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## 📈 Performance Tips

1. **Optimize Images**: 
   - Use WebP format
   - Compress images (TinyPNG, ImageOptim)
   - Recommended size: < 200KB per image

2. **Minimize Files**:
   ```bash
   # Use online minifiers or:
   npm install -g minify
   minify styles.css > styles.min.css
   minify script.js > script.min.js
   ```

3. **Enable Caching**: Add to repository root:
   ```
   # netlify.toml
   [[headers]]
     for = "/*"
     [headers.values]
       Cache-Control = "public, max-age=31536000"
   ```

## 🐛 Troubleshooting

### Issue: Images not loading
**Solution**: Use absolute URLs or ensure images are in the same directory

### Issue: Animations not working
**Solution**: Check browser console for JavaScript errors, ensure script.js is loaded

### Issue: Mobile menu not closing
**Solution**: Clear browser cache and hard reload (Ctrl+Shift+R)

### Issue: Fonts not displaying
**Solution**: Check Google Fonts link is active and not blocked

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Ravi Kumar**
- Website: [your-website.com](https://your-website.com)
- LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)
- GitHub: [github.com/yourusername](https://github.com/yourusername)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show Your Support

Give a ⭐️ if you like this project!

## 📞 Contact

For any questions or suggestions, feel free to reach out:
- Email: your.email@example.com
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)

---

**Built with 💙 and passion for technology**

Last Updated: February 2024
