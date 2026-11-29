# Kuldeep — The Web Developer 🚀

A stunning, animated personal portfolio website for **Kuldeep** (Username Name — Caption K).

## ✨ Features

- **Animated particle canvas background** with mouse-reactive particles
- **Custom cursor** with smooth follower animation
- **Typewriter effect** rotating through roles
- **Scroll-reveal animations** on all sections
- **Experience timeline** with animated entry
- **Projects showcase** with category filters (All / Frontend / Webapp / Fullstack)
- **Contact form** (triggers mailto) + **WhatsApp** quick-connect button
- **Responsive** — works on all screen sizes
- **Loading screen** with animated progress bar
- **Scroll progress bar** at top of page

---

## 📁 Folder Structure

```
kuldeep-portfolio/
├── index.html                  ← Entry point
├── src/
│   ├── css/
│   │   ├── style.css           ← Main styles & component CSS
│   │   ├── animations.css      ← Keyframes & entrance animations
│   │   └── responsive.css      ← Media queries
│   ├── js/
│   │   ├── data.js             ← ⭐ All your content — EDIT THIS!
│   │   ├── navbar.js           ← Navigation component
│   │   ├── hero.js             ← Hero section + typewriter + counters
│   │   ├── about.js            ← About + skills cloud
│   │   ├── experience.js       ← Timeline / journey
│   │   ├── projects.js         ← Filterable projects grid
│   │   ├── contact.js          ← Contact form + WhatsApp/Email
│   │   ├── footer.js           ← Footer + socials
│   │   ├── animations.js       ← Canvas particles + scroll reveal
│   │   └── main.js             ← Bootstrap / app entry
│   └── assets/
│       └── images/             ← Place your photo here
└── components/                 ← (For future component files)
```

---

## 🛠️ Customisation Guide

### Step 1 — Edit `src/js/data.js`

This is the **single source of truth**. Change these fields:

```js
const KD = {
  name:      "Kuldeep",
  whatsapp:  "919876543210",   // Your number with country code
  email:     "kuldeep@example.com",
  // ... skills, experience, projects
};
```

### Step 2 — Add your photo

Place your photo inside `src/assets/images/kuldeep.jpg`.

Then in `src/js/hero.js`, replace:
```html
<div class="hero-avatar-placeholder">K</div>
```
with:
```html
<img src="src/assets/images/kuldeep.jpg" alt="Kuldeep" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />
```

### Step 3 — Add real project links

In `data.js`, update each project's `demo` and `code` fields:
```js
demo: "https://your-project-live.com",
code: "https://github.com/kuldeep/project",
```

### Step 4 — Add social links

In `src/js/footer.js`, update the `href="#"` values for GitHub and LinkedIn.

---

## 🚀 Running Locally

Just open `index.html` in your browser — no build step needed!

```bash
# Or use VS Code Live Server extension for hot-reload
```

---

## 🌐 Deploying

| Platform    | Steps                                                        |
|-------------|--------------------------------------------------------------|
| **Netlify** | Drag & drop the `kuldeep-portfolio` folder on netlify.com    |
| **Vercel**  | `vercel --prod` from the project root                        |
| **GitHub Pages** | Push to GitHub, enable Pages on the main branch        |

---

## 🎨 Colour Palette

| Token         | Value     | Use              |
|---------------|-----------|------------------|
| `--accent-1`  | `#7c3aed` | Violet — primary |
| `--accent-2`  | `#06b6d4` | Cyan — secondary |
| `--accent-3`  | `#f59e0b` | Amber — accent   |
| `--bg-primary`| `#0a0a0f` | Page background  |

Change these CSS variables in `src/css/style.css` → `:root {}` to retheme the whole site instantly.

---

Made with ❤️ by **Kuldeep — The Web Developer**
