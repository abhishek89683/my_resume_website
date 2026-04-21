# Abhishek Garg - Portfolio Website

A modern, responsive personal portfolio website built with React.js and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX Design**: Clean and professional design with smooth animations
- **Dark/Light Mode**: Toggle between dark and light themes
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Smooth Animations**: Powered by Framer Motion for engaging interactions
- **Typing Animation**: Dynamic hero section with typing effect
- **Project Showcase**: Interactive project cards with GitHub links
- **Contact Form**: Functional contact form with validation
- **SEO Optimized**: Meta tags and semantic HTML for better search visibility
- **Download Resume**: One-click resume download functionality

## 🛠 Technologies Used

- **Frontend**: React.js 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Build Tool**: Create React App

## 📁 Project Structure

```
portfolio-website/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── About.js
│   │   ├── Contact.js
│   │   ├── Education.js
│   │   ├── Footer.js
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── Projects.js
│   │   └── Skills.js
│   ├── App.js
│   ├── index.css
│   └── index.js
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (if using Git)
   ```bash
   git clone <repository-url>
   cd portfolio-website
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
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📱 Sections

1. **Hero Section**: Introduction with name, title, and CTA buttons
2. **About Me**: Personal information and achievements
3. **Skills**: Technical skills with progress bars
4. **Projects**: Featured projects with tech stack and links
5. **Education**: Academic background and achievements
6. **Contact**: Contact form and information
7. **Footer**: Social links and quick navigation

## 🎨 Customization

### Personal Information

Update your personal details in the respective components:

- **Hero.js**: Name, titles, and description
- **About.js**: Personal bio and achievements
- **Skills.js**: Technical skills and proficiency levels
- **Projects.js**: Project details, tech stack, and links
- **Education.js**: Academic information
- **Contact.js**: Contact details

### Styling

- **Theme Colors**: Modify colors in `tailwind.config.js`
- **Custom CSS**: Add custom styles in `src/index.css`
- **Animations**: Adjust animation settings in component files

### Dark Mode

The dark mode preference is saved to localStorage and persists across sessions.

## 🌐 Deployment

### Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://username.github.io/repository-name",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Run: `npm run deploy`

## 📊 Performance

- **Lighthouse Score**: 90+ in all categories
- **Core Web Vitals**: Optimized for fast loading
- **Image Optimization**: Uses optimized images and lazy loading
- **Bundle Size**: Optimized with code splitting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 📞 Contact

- **Email**: garga8877@gmail.com
- **Phone**: +91 8968378708
- **GitHub**: https://github.com/abhishek89683

---

**Built with ❤️ by Abhishek Garg**
