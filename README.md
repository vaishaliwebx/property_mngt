# Hometain 🏠 - Property Maintenance & Home Services Booking System

Hometain is a premium, modern property management and booking application built using Angular. It allows property owners to manage their properties and seamlessly book home maintenance services, appliance servicing, painting, and professional packages.

---

## 🌟 Key Features

- **🔐 Authentication & Onboarding**: Seamless login flow and property setup profile routing.
- **🏡 Property Management**: Add, update, and manage your properties directly inside the app.
- **⚡ Service Catalog & Discovery**: Browse, search, and discover maintenance packages and services by category (Flooring, Appliance Services, AC Deep Clean, painting, etc.).
- **🛒 Interactive Cart System**: Add multiple services to a centralized cart with live cost calculations.
- **📅 Dynamic Booking Calendar**: Pick custom date/time slots for each service.
- **📋 Booking History**: Complete details page to track ongoing and past bookings.
- **📱 Responsive Layout**: Premium, responsive interface optimized for both desktop (left rail navigation) and mobile (bottom tab bar).

---

## 🛠️ Technology Stack

- **Framework**: Angular 22 (Standalone components)
- **Styling**: SCSS (CSS variables, responsive design, custom gradients)
- **State Management**: Reactive programming using RxJS Observables
- **Build Tool**: Angular CLI & `@angular/build`
- **Testing**: Vitest unit testing framework

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Installation
Install all dependencies:
```bash
npm install
```

### 3. Local Development
Run the local development server:
```bash
npm start
```
Open `http://localhost:4200/` in your browser.

---

## 🌐 Hosting & Deployment

Hometain is built as a static client-side application. The compiled output can be hosted for **free** on any static hosting platform (like Netlify or Vercel).

### Option 1: Netlify (Easiest - Already Configured)
This project includes a `netlify.toml` file configured to deploy the built Angular files from `dist/propertymngt/browser`.

1. Run a build to generate the production files:
   ```bash
   npm run build
   ```
2. Go to [Netlify Drop](https://app.netlify.com/drop).
3. Drag and drop the `dist/propertymngt/browser` directory.
4. Netlify will instantly generate a live public link!

*Note: For continuous deployment, you can connect your Git repository to Netlify so it auto-rebuilds on every push.*

### Option 2: Vercel CLI
1. Run `npx vercel` in the project root directory.
2. Log in and follow the prompts. Vercel will automatically detect Angular and handle the build and deployment.
