# Basheer Shihab Ash Shukry - Professional Portfolio

A modern, high-end, responsive personal portfolio website built with **React**, **Vite**, and **Vanilla CSS**. Designed with a professional dark theme, clean typography, interactive glassmorphism cards, and a chronological education timeline.

## 🚀 Features

- **Responsive Design**: Looks stunning on desktops, tablets, and mobile screens.
- **Dark Theme Aesthetics**: Deep cosmic colors contrasted with emerald/cyan gradients.
- **Scroll Spy Navbar**: Header links automatically highlight as you scroll through sections.
- **Chronological Timeline**: Neatly showcases university degree and high school education details.
- **Interactive Contact Form**: A styled frontend contact form with mock submission feedback.
- **One-Click Resume Download**: High-quality download link direct to your resume PDF.

---

## 🛠️ Local Development

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### Steps

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   *This starts the local development server at `http://localhost:5173/`.*

3. **Build for Production**:
   ```bash
   npm run build
   ```
   *Compiles clean, optimized static files to the `/dist` folder.*

---

## 🌐 GitHub Pages Deployment

The project is pre-configured with relative asset paths (`base: './'` in `vite.config.js`), making it extremely simple to deploy onto GitHub Pages.

### Method 1: Using `gh-pages` branch (Recommended & Easiest)

1. Install the `gh-pages` package:
   ```bash
   npm install -D gh-pages
   ```

2. Open `package.json` and add the following scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. Run the deploy script to compile and publish:
   ```bash
   npm run deploy
   ```
   *This will compile your project and automatically push the compiled files to a `gh-pages` branch on your GitHub repository.*

4. On GitHub, go to your repository **Settings** -> **Pages** -> under **Build and deployment**, set the source branch to `gh-pages`.

### Method 2: GitHub Actions (Continuous Deployment)

Alternatively, you can set GitHub Actions to build your site automatically on every push:
1. Go to repository **Settings** -> **Pages**.
2. Select **GitHub Actions** as the source.
3. Configure the standard **Static HTML** or **Vite** starter workflow to build `dist`.

---

## 📂 Project Structure

```
├── public/
│   ├── Basheer Shihab Ash Shukry - Resume.pdf  # Your CV file
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── profile.png                         # Your profile photo
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── index.css                               # Main stylesheet & design system
│   └── main.jsx
├── vite.config.js                              # Build settings
└── package.json
```
