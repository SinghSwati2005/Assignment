This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).
# Fitness SaaS Landing Page

![Next.js](https://img.shields.io/badge/Next.js-16-blue?logo=next.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.3-blue?logo=tailwind-css&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)

**Live Deployed Link:** [https://assignment-roan-alpha.vercel.app/]  
**GitHub Repository:** [(https://github.com/SinghSwati2005/Assignment/)]

---

## About The Project

This project is a **modern Fitness SaaS landing page**, built entirely with **Next.js 16**, **JavaScript**, and **Tailwind CSS**, and optimized using **Vercel v0 (Turbopack)**.  

The landing page is designed to showcase a **premium SaaS experience**, incorporating **dark themes, glassmorphic elements, animated gradients**, and a clean **blue-purple gradient color scheme**. It’s fully **responsive**, follows modern React best practices, and uses **Lucide icons** for consistent visual language.

> **Note:** All images used in this project were sourced externally for demo purposes. They are used for layout and design illustration only.

---

### Why Vercel v0 (Turbopack)?

Vercel v0 (Turbopack) is the **next-generation bundler for JavaScript/React projects**, integrated with Next.js. Its key advantages for this project include:

- **Near-instant builds**: Hot reloading updates instantly without full rebuilds.  
- **Optimized production builds**: Minimal bundle size with faster load times.  
- **Simplified workflow**: Less configuration required compared to Webpack.  
- **Enhanced performance**: Ideal for visually rich SaaS landing pages with animations.  

Using Turbopack ensures that development is **smooth, fast, and highly responsive**, especially when working with large images, animated components, and gradient-heavy sections.

---

## Features

### Hero Section
- Full-screen **dark-themed layout** with subtle grid backgrounds.  
- Three strategically placed **fitness images** with depth and hover effects.  
- Floating **stat cards** featuring strength, calories, and streak counts.  
- **Glassmorphic overlays** and **animated gradient highlights**.  
- Modern typography with **Geist font** optimized via `next/font`.

### Features Section
- Asymmetric **bento-grid layout** for main and secondary features.  
- Gradient orbs and glowing borders for interactive visual feedback.  
- Dynamic hover animations that highlight feature cards.  
- Lucide icons dynamically rendered using **React components**.  
- Secondary features like “Exercise Library”, “Goal Tracking”, and “Health Sync” with accent colors and gradient effects.

### Testimonials Section
- **Glassmorphic cards** for user feedback.  
- Avatar images with names, ratings, and quote text.  
- Interactive hover effects and subtle shadows.

### Pricing Section
- Three-tier pricing plans: Basic, Standard, Premium.  
- Gradient backgrounds with a highlighted “Most Popular” plan.  
- Responsive layout for mobile, tablet, and desktop screens.

### Footer
- Comprehensive site navigation.  
- Social media links (icons included).  
- Newsletter signup form with responsive design.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org)  
- **Bundler:** [Vercel v0 (Turbopack)](https://vercel.com/blog/turbopack-the-future-of-javascript-bundling)  
- **Styling:** Tailwind CSS  
- **Icons:** [Lucide React](https://lucide.dev)  
- **Language:** JavaScript (React)  
- **Fonts:** Geist (optimized via `next/font`)  
- **Deployment:** Vercel

---

## Component Architecture

- `HeroSection` – Full-screen landing with images, stats, and gradient overlays.  
- `FeaturesSection` – Bento-grid layout with main and secondary features.  
- `TestimonialsSection` – User feedback cards with stars and avatars.  
- `PricingSection` – Three-tier responsive pricing cards with highlighted popular plan.  
- `Footer` – Navigation, social links, and newsletter form.  

> Each section uses **modular React components** for reusability and clean structure. Hover states, gradient animations, and glassmorphic designs are implemented using **Tailwind utility classes**.

---

## Screenshots

![Hero Section]<img width="1855" height="1268" alt="image" src="https://github.com/user-attachments/assets/5ee9d1d0-d414-4911-a6d9-cf64d71c2599" />
![Features Section](<img width="1814" height="1846" alt="image" src="https://github.com/user-attachments/assets/427c8c5f-2805-4280-bbc9-eee41159b362" />
  


---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/yourusername/your-repo-name.git
cd your-repo-name

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
