# Growthmate - SMMA Website 🚀

A modern, premium SMMA website for real estate business automation with glassmorphism design and fully functional booking system.

## 📋 Project Structure

```
growthmate/
├── index.html          # Main HTML structure
├── styles.css          # All styling with glassmorphism effects
├── script.js           # Interactive features & form handling
└── README.md           # This file
```

## ✨ Features

- **Glassmorphism Design**: iOS-like liquid glass effect with backdrop blur
- **Fully Responsive**: Works perfectly on mobile, tablet, and desktop
- **Modern Animations**: Smooth transitions and scroll animations
- **Functional Booking Form**: Complete form with validation
- **Local Storage**: Saves form submissions (can integrate with backend)
- **Fast & Lightweight**: No heavy dependencies, pure HTML/CSS/JS
- **Easy to Edit**: All code is well-commented and organized
- **SEO-Friendly**: Proper semantic HTML structure

## 🚀 Quick Start

### 1. Open Files
1. Open VS Code
2. Open the folder containing `index.html`, `styles.css`, and `script.js`
3. Install "Live Server" extension (if you don't have it)
4. Right-click `index.html` → "Open with Live Server"

### 2. View Website
The website will open in your browser. All changes you make in the code will auto-refresh!

## 🎨 Customization Guide

### Change Brand Colors

Edit the CSS variables at the top of `styles.css`:

```css
:root {
    --primary: #6366f1;              /* Main brand color (Indigo) */
    --primary-light: #818cf8;        /* Lighter shade */
    --primary-dark: #4f46e5;         /* Darker shade */
    --secondary: #ec4899;            /* Accent color (Pink) */
    --success: #10b981;              /* Success color */
    --warning: #f59e0b;              /* Warning color */
    --danger: #ef4444;               /* Danger color */
}
```

### Update Company Information

In `index.html`, update:
- **Logo Text**: Change `<span class="logo-text">Growthmate</span>`
- **Hero Title**: Update the main heading
- **Service Descriptions**: Edit `.service-card` sections
- **Pricing**: Modify the `.pricing-card` sections
- **Footer**: Update contact info in `<footer>` section

### Change Hero Statistics

In the hero section, update:
```html
<div class="stat-number">3.5x</div>
<div class="stat-label">Faster Closing</div>
```

### Modify Services

Each service is in a `.service-card`:
```html
<div class="service-card glass-card">
    <div class="service-icon">📧</div>  <!-- Change emoji -->
    <h3>Lead Nurturing</h3>             <!-- Change title -->
    <p>Your description here</p>        <!-- Change description -->
</div>
```

### Update Testimonials

Find the `.testimonials` section and update:
```html
<div class="testimonial glass-card">
    <div class="testimonial-header">
        <div class="stars">⭐⭐⭐⭐⭐</div>
        <p class="testimonial-name">John Doe</p>
        <p class="testimonial-role">Real Estate Agent</p>
    </div>
    <p class="testimonial-text">"Your testimonial text here"</p>
</div>
```

### Adjust Pricing Plans

Each plan is a `.pricing-card`:
```html
<div class="pricing-card glass-card">
    <h3>Plan Name</h3>
    <div class="price">$2,997<span>/month</span></div>
    <p class="price-desc">Your description</p>
    <ul class="features">
        <li>✓ Feature 1</li>
        <li>✓ Feature 2</li>
    </ul>
    <button class="btn-secondary" onclick="openBookingModal()">CTA</button>
</div>
```

## 📝 Form Customization

### Add New Form Fields

In `index.html`, add to the `#bookingForm`:

```html
<div class="form-group">
    <label for="fieldName">Field Label *</label>
    <input type="text" id="fieldName" name="fieldName" required placeholder="Placeholder">
</div>
```

Then update `script.js` to capture it:

```javascript
function handleFormSubmit(event) {
    const formData = {
        // ... existing fields ...
        fieldName: document.getElementById('fieldName').value,
    };
}
```

### Form Validation

Add custom validation in the `validateForm()` function:

```javascript
if (!data.fieldName) {
    showErrorMessage('Please enter your field name');
    return false;
}
```

## 🔧 Advanced Customization

### Change Glassmorphism Effect

In `styles.css`, adjust:
```css
.glass-card {
    background: var(--glass);
    backdrop-filter: blur(20px);      /* Increase/decrease blur */
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(148, 163, 184, 0.2);
}
```

### Modify Animations

All animations are in `styles.css`. Change timing:
```css
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }  /* Adjust movement */
}
```

### Adjust Typography

Change font sizes in `styles.css`:
```css
.section-title {
    font-size: 2.8rem;    /* Desktop size */
}

@media (max-width: 768px) {
    .section-title {
        font-size: 2rem;  /* Mobile size */
    }
}
```

## 📱 Responsive Design

The website is mobile-first and includes breakpoints:
- **Desktop**: 1024px+
- **Tablet**: 768px - 1024px
- **Mobile**: Below 768px

All media queries are at the bottom of `styles.css`.

## 🔗 Form Submission Handling

Currently, form submissions are saved to browser's `localStorage`. To integrate with a backend:

### Option 1: Backend API

Update in `script.js`:

```javascript
// Replace localStorage code with:
fetch('https://your-backend.com/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
})
.then(res => res.json())
.then(data => showSuccessMessage())
.catch(err => showErrorMessage('Submission failed'));
```

### Option 2: Email Service (Formspree, Netlify Forms, etc.)

Update the form action:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" onsubmit="handleFormSubmit(event)">
```

### Option 3: Google Sheets

Use Google Apps Script to capture form data to a spreadsheet.

## 🎯 SEO Optimization

Update `index.html` head section:

```html
<title>Growthmate - Real Estate Business Automation</title>
<meta name="description" content="Your meta description here">
<meta name="keywords" content="real estate, automation, smma">
```

## 📊 View Form Submissions

Open browser console (F12) and type:
```javascript
getSubmissions()  // View all submissions
clearSubmissions() // Clear all data
```

## 🌐 Deployment

### Deploy to Netlify (Free)

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Connect your repository
4. Deploy! (Done in seconds)

### Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import project
4. Deploy!

### Deploy to GitHub Pages

1. Create GitHub repository
2. Push all files
3. Enable GitHub Pages in settings
4. Website is live at `username.github.io/repository-name`

## 🎨 Color Palette Reference

- **Primary Blue**: `#6366f1` (Used for CTAs and highlights)
- **Secondary Pink**: `#ec4899` (Used for accents)
- **Success Green**: `#10b981` (Used for success messages)
- **Background Dark**: `#0f172a` (Main background)
- **Text Light**: `#f1f5f9` (Main text color)

## 🚀 Performance Tips

1. **Optimize Images**: Compress hero images
2. **Lazy Load**: Add `loading="lazy"` to images
3. **Minify CSS/JS**: Before production deployment
4. **Enable Caching**: On production server
5. **Use CDN**: For faster global delivery

## 📞 Support & Questions

- Check console (F12) for error messages
- All code is commented - read the comments!
- Adjust CSS variables for easy theme changes
- Test on mobile devices using browser dev tools

## 📄 License

Free to use and modify for your business!

---

**Built with ❤️ for Growthmate**

Last Updated: 2024
