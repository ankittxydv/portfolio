# Portfolio Website - Ankit Yadav

A professional, light-themed portfolio website built with React.js and Vite. Designed to be clean, responsive, and recruiter-friendly.

## 🚀 Live Demo

[Link to Live Demo]

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router (via scroll refs)
- **Deployment:** Vercel (Ready)

## ✨ Features

- **Responsive Design:** Fully optimized for desktop, tablet, and mobile devices.
- **Clean UI:** Professional light theme with subtle shadows and consistent spacing.
- **Project Showcase:** Detailed cards for featured projects with GitHub and Live Demo links.
- **Smooth Navigation:** Sticky navbar with smooth scroll to sections.
- **Contact Form:** Functional contact form (frontend simulation + mailto fallback).

## 📂 Project Structure

```
portfolio/
├── public/          # Static assets
├── src/
│   ├── components/  # Reusable UI components
│   ├── App.jsx      # Main application layout
│   ├── main.jsx     # Entry point
│   └── index.css    # Global styles & Tailwind directives
├── index.html       # HTML template
├── package.json     # Dependencies & scripts
└── vite.config.js   # Vite configuration
```

## 🔧 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ankitxydv/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🚀 Deployment (Vercel)

1. Push your code to GitHub.
2. Log in to [Vercel](https://vercel.com/).
3. Import your repository.
4. Framework Preset should automatically detect "Vite".
5. Click **Deploy**.

## 📝 Customization

- Update `src/components/` files to change content.
- Replace `public/resume.pdf` with your actual resume.
- Update social links in `src/components/Footer.jsx`.

## 📄 License

This project is licensed under the MIT License.
