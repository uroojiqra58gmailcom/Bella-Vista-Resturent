# Bella Vista Restaurant Website

A modern, responsive restaurant website built with React, TypeScript, Tailwind CSS, and Framer Motion. Features advanced animations, glassmorphism effects, and a fully interactive user experience.

## 🚀 Features

### Core Features
- **Responsive Design**: Fully responsive across all devices
- **Modern UI/UX**: Clean, elegant design with professional aesthetics
- **Interactive Menu**: Filterable menu with cart functionality
- **Reservation System**: Complete booking form with validation
- **Image Gallery**: Interactive gallery with modal viewing
- **Contact Form**: Functional contact form with status feedback
- **Testimonials**: Animated carousel with customer reviews

### Advanced Features
- **3D Animations**: Hover effects and 3D transforms
- **Glassmorphism**: Modern glass-like UI elements
- **Smooth Scrolling**: Seamless navigation between sections
- **Parallax Effects**: Dynamic background animations
- **Loading States**: Interactive loading animations
- **Form Validation**: Real-time form validation and feedback
- **Accessibility**: ARIA labels and keyboard navigation

### Technical Features
- **TypeScript**: Full type safety and better development experience
- **Framer Motion**: Advanced animations and transitions
- **Tailwind CSS**: Utility-first CSS framework
- **Component Architecture**: Modular, reusable components
- **Performance Optimized**: Lazy loading and optimized animations

## 🛠️ Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd "C:\memex _folder\OneDrive\TRIL OF CURSOUR"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the website.

## 📁 Project Structure

```
TRIL OF CURSOUR/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation with glassmorphism
│   │   ├── Hero.tsx            # Hero section with 3D effects
│   │   ├── About.tsx           # About section with animations
│   │   ├── Menu.tsx            # Interactive menu with cart
│   │   ├── Gallery.tsx         # Image gallery with modal
│   │   ├── Testimonials.tsx    # Customer reviews carousel
│   │   ├── Reservations.tsx    # Booking form
│   │   ├── Contact.tsx         # Contact form and info
│   │   ├── Footer.tsx          # Footer with social links
│   │   └── ScrollToTop.tsx     # Scroll to top button
│   ├── App.tsx                 # Main app component
│   ├── index.tsx               # App entry point
│   └── index.css               # Global styles and utilities
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Orange gradient (#ed6f1a to #f19440)
- **Secondary**: Gray scale (#0f172a to #f8fafc)
- **Accent**: Various complementary colors

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Animations
- **Hover Effects**: Scale, glow, and lift animations
- **Page Transitions**: Smooth fade and slide animations
- **3D Effects**: Perspective transforms and rotations
- **Loading States**: Spinner and progress animations

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to modify the color scheme:
```javascript
colors: {
  primary: {
    // Your custom primary colors
  },
  secondary: {
    // Your custom secondary colors
  }
}
```

### Content
- Update restaurant information in each component
- Replace placeholder images with actual photos
- Modify menu items in `Menu.tsx`
- Update contact information in `Contact.tsx` and `Footer.tsx`

### Animations
Adjust animation timing and effects in individual components or modify the global animation utilities in `index.css`.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder** to your preferred hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3
   - Any static hosting service

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help with the project, please open an issue or contact the development team.

---

**Built with ❤️ for the culinary world**
