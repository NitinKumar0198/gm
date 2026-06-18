# 🚀 Growthmate - Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Extract the ZIP
- Extract `growthmate-smma-website.zip` to your desired location

### Step 2: Open in VS Code
```bash
# Navigate to the folder
cd growthmate-smma-website

# Open in VS Code
code .
```

### Step 3: Install Live Server Extension
1. In VS Code, go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
2. Search for "Live Server"
3. Install by Ritwick Dey
4. Click "Install"

### Step 4: Run the Website
1. Right-click on `index.html`
2. Select "Open with Live Server"
3. Website opens automatically in your browser!

### Step 5: Start Editing
- Edit `index.html`, `styles.css`, or `script.js`
- Changes appear instantly in your browser
- Make your customizations!

---

## 📁 Project Structure

```
growthmate-smma-website/
├── index.html              ← Main website (edit content here)
├── styles.css              ← Design & layout (edit colors/fonts here)
├── script.js               ← Interactive features & form logic
├── config.js               ← Easy configuration file
├── package.json            ← Project metadata
├── README.md               ← Full documentation
├── INTEGRATION_GUIDE.js    ← Backend integration options
├── QUICK_START.md          ← This file
├── .gitignore              ← Git configuration
└── .vscode/
    ├── settings.json       ← VS Code settings
    └── extensions.json     ← Recommended extensions
```

---

## 🎨 Quick Edits

### Change Brand Name
In `index.html`, find and replace:
```html
<span class="logo-text">Growthmate</span>
```

### Change Primary Color
In `styles.css`, edit:
```css
--primary: #6366f1;  /* Change this to your color */
```

### Change Pricing
In `index.html`, find `.pricing-card` sections and edit the prices

### Add Your Contact Info
In `index.html`, go to footer and update:
```html
<p>Email: hello@growthmate.io</p>
<p>Phone: +1 (555) 123-4567</p>
```

---

## 🔗 Connect Form to Email

### Option 1: Formspree (Easiest)
1. Go to https://formspree.io
2. Sign up (free)
3. Create a new form and copy ID
4. In `index.html`, update the form:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```
5. Done! You'll get emails

### Option 2: Zapier (Most Powerful)
1. Go to https://zapier.com
2. Create a Zap with webhook trigger
3. Copy webhook URL
4. See `INTEGRATION_GUIDE.js` for implementation

See `INTEGRATION_GUIDE.js` and `README.md` for more options!

---

## 📱 Preview on Different Devices

### Mobile Preview in VS Code
1. Press F12 to open DevTools
2. Click device toggle (Ctrl+Shift+M)
3. Select device or resize window

### Test Different Screen Sizes
- Mobile: 375px width
- Tablet: 768px width
- Desktop: 1024px+ width

All handled automatically!

---

## 🚀 Deploy Your Website

### Option 1: Netlify (Easiest)
1. Push to GitHub
2. Go to https://netlify.com
3. Connect GitHub repo
4. Deploy! (Done in seconds)

### Option 2: Vercel
1. Push to GitHub
2. Go to https://vercel.com
3. Import project
4. Deploy!

### Option 3: GitHub Pages
1. Push to GitHub
2. Go to Settings → Pages
3. Select main branch
4. Your site is live!

### Option 4: Any Web Host
Just upload these files via FTP:
- index.html
- styles.css
- script.js
- config.js
- README.md

---

## ✏️ File Guide

### index.html
- Contains all website structure
- Edit text, titles, descriptions
- Add/remove sections
- Update links and CTAs

### styles.css
- All visual styling
- Colors, fonts, spacing
- Animations and effects
- Responsive design rules

### script.js
- Form functionality
- Modal interactions
- Animations and effects
- Form validation

### config.js
- Centralized configuration
- Easy to customize content
- Optional: not required to run

---

## 🐛 Troubleshooting

### Live Server Won't Start
- Make sure Live Server extension is installed
- Try restarting VS Code
- Right-click index.html again

### Form Not Working
- Check browser console (F12)
- Verify all input IDs match in JS
- Check form validation in script.js

### Styling Looks Off
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Check if CSS file is linked properly

### Mobile View Doesn't Responsive
- Check viewport meta tag in HTML head
- Open DevTools (F12) and toggle device mode
- Test with different screen sizes

---

## 💡 Tips & Tricks

### Add New Service Card
Copy an existing `.service-card` div in HTML and edit the content

### Change All Colors at Once
Edit the `:root` variables in styles.css - all colors update globally!

### View Form Submissions
Open browser console (F12) and type:
```javascript
getSubmissions()
```

### Change Animation Speed
In styles.css, find `animation:` and adjust the time value

---

## 📚 Need Help?

1. **Read README.md** - Full documentation
2. **Check INTEGRATION_GUIDE.js** - Backend integration options
3. **Search code comments** - Code is well-commented
4. **Check browser console** (F12) - Shows any errors

---

## ✅ Checklist Before Launch

- [ ] Update company name and logo
- [ ] Change all content to match your brand
- [ ] Update contact information
- [ ] Connect form to email service
- [ ] Test form submission
- [ ] Test on mobile devices
- [ ] Check all links work
- [ ] Verify images load
- [ ] Review colors match brand
- [ ] Deploy to hosting

---

## 🎯 Next Steps

1. **Customize** - Edit content in index.html
2. **Brand** - Change colors and logo
3. **Test** - Open in browser, test form
4. **Connect** - Link form to email service
5. **Deploy** - Push to Netlify/Vercel
6. **Share** - Get your website live!

---

**You're all set! Start editing and building your amazing website! 🚀**

Questions? Check README.md or INTEGRATION_GUIDE.js
