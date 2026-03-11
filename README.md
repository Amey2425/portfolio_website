# Amey Mirashi - Portfolio Website

A modern, premium, developer portfolio website built using Next.js, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Utility Libraries:** `clsx`, `tailwind-merge`
- **Theme:** `next-themes` (Dark / Light mode support)

## 📂 Project Structure

- `/src/app` - Next.js App Router layout, page, and global styles
- `/src/components` - Reusable UI components (Buttons, Glassmorphism Cards, Modals)
- `/src/sections` - Modular portfolio sections (Hero, About, Skills, Projects, etc.)
- `/src/data/profile.json` - **Easy Editing** - Modify this file to update all portfolio content!
- `/src/lib` - Utility functions

## 🛠️ Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🌐 Deployment Instructions

The project is ready for production. You can seamlessly deploy this to Vercel, Netlify, or GitHub Pages.

### Deploying to Vercel (Recommended)
1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and sign in.
3. Click **Add New Project** and import your repository.
4. Leave all build settings as default (`npm run build`).
5. Click **Deploy**. Vercel will automatically build and host your portfolio.

### Deploying to Netlify
1. Push your code to a GitHub repository.
2. Go to [Netlify](https://www.netlify.com/) and sign in.
3. Click **Add new site** > **Import an existing project**.
4. Select your GitHub repo.
5. Build command: `npm run build`
   Publish directory: `.next`
6. Click **Deploy site**.

### Important Notes
- Remember to replace `/Amey_Mirashi_Resume.pdf` in the `public` folder with your actual resume PDF.
- Edit `src/data/profile.json` to swap out images, text, and project links over time.
