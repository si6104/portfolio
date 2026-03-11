# Sai Trivedi - Developer Portfolio

A modern, interactive developer portfolio website built with React and Tailwind CSS, featuring glassmorphism design, hexagonal skills visualization, dark/light mode, and GitHub integration.

![Portfolio Preview](./public/og-image.png)

## 🚀 Features

- **Glassmorphism Design** - Modern frosted glass aesthetic with backdrop blur effects
- **Hexagonal Skills Grid** - Unique honeycomb layout with circular progress indicators showing skill proficiency
- **Dark/Light Mode** - Toggle between themes with persistent preference
- **Responsive Layout** - Mobile-first design that works on all devices
- **GitHub Integration** - Real-time GitHub stats and repository display
- **Contact Form** - Netlify Forms integration for easy contact
- **Hover Animations** - Smooth hover and tap effects using Framer Motion
- **SEO Optimized** - Meta tags, OG tags, and semantic HTML
- **Performance Focused** - Lazy loading, code splitting, and optimized assets

## 📦 Tech Stack

- **Frontend Framework**: React 18
- **Styling**: Tailwind CSS with glassmorphism extensions
- **Animations**: Framer Motion (hover effects)
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Netlify

## 🛠️ Project Structure

```
Portfolio/
├── public/
│   ├── favicon.svg          # ST monogram favicon
│   ├── 404.html             # Custom 404 page
│   └── resume.pdf           # Downloadable resume (add your own)
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AnimatedCounter.jsx
│   │   ├── ContactForm.jsx
│   │   ├── HexagonSkill.jsx     # Hexagonal skill with progress ring
│   │   ├── HoneycombGrid.jsx    # Three-tier honeycomb layout
│   │   ├── LoadingScreen.jsx
│   │   ├── Navbar.jsx
│   │   ├── ParticleBackground.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ScrollReveal.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SectionTitle.jsx
│   │   ├── SectionWrapper.jsx
│   │   ├── Skeleton.jsx
│   │   ├── TimelineItem.jsx
│   │   └── TypeWriter.jsx
│   ├── sections/            # Page sections
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── GitHub.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── Tools.jsx
│   ├── hooks/               # Custom React hooks
│   │   ├── index.js
│   │   ├── useFetch.js
│   │   ├── useInView.js
│   │   ├── useLocalStorage.js
│   │   ├── useScrollPosition.js
│   │   ├── useSmoothScroll.js
│   │   └── useWindowSize.js
│   ├── utils/               # Utility functions
│   │   ├── index.js
│   │   ├── animations.js
│   │   ├── animationVariants.js
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   ├── performanceOptimizer.js
│   │   ├── performanceTest.js
│   │   └── qrUtils.js
│   ├── context/             # React context providers
│   │   └── ThemeContext.jsx
│   ├── config/              # Configuration files
│   │   └── performance.js
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles with hexagon CSS
├── netlify/
│   └── functions/           # Netlify serverless functions
│       ├── contact.js
│       └── github-stats.js
├── index.html               # HTML entry point
├── netlify.toml             # Netlify configuration
├── package.json             # Dependencies and scripts
├── postcss.config.js        # PostCSS configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── vite.config.js           # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/si6104/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Update environment variables** (optional)
   ```env
   VITE_GITHUB_TOKEN=your_github_token
   VITE_GITHUB_USERNAME=si6104
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   Navigate to `http://localhost:3000`

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📝 Customization

### Personal Information

Update your information in these files:

1. **`src/sections/Hero.jsx`** - Name, roles, and tagline
2. **`src/sections/About.jsx`** - Bio, education, and interests
3. **`src/sections/Projects.jsx`** - Your projects
4. **`src/sections/Skills.jsx`** - Your skills and proficiency
5. **`src/sections/Experience.jsx`** - Work experience
6. **`src/sections/Contact.jsx`** - Contact information
7. **`src/utils/constants.js`** - Site-wide constants

### Styling

- **Colors**: Modify `tailwind.config.js` for custom color schemes
- **Fonts**: Update Google Fonts in `index.html`
- **Animations**: Customize in `src/utils/animations.js`

### Adding Your Resume

Place your resume PDF at `public/resume.pdf`

### Adding Profile Photo

Replace the placeholder in `src/sections/About.jsx` with your image:
```jsx
<img src="/your-photo.jpg" alt="Sai Trivedi" className="..." />
```

## 🚀 Deployment

### Deploy to Netlify

1. **Connect to GitHub**
   - Create a new site on Netlify
   - Connect your GitHub repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Add Environment Variables**
   - Go to Site Settings > Build & Deploy > Environment
   - Add your environment variables

4. **Deploy**
   - Push to your repository
   - Netlify will automatically deploy

### Manual Deploy

```bash
# Build the project
npm run build

# Deploy to Netlify
npx netlify deploy --prod --dir=dist
```

## 📧 Contact Form Setup

The contact form uses Netlify Forms. To enable:

1. Forms are automatically detected by Netlify
2. Submissions appear in Netlify dashboard under "Forms"
3. Configure email notifications in Netlify settings

For custom email handling, update `netlify/functions/contact.js` with your email service (SendGrid, Mailgun, etc.).

## 🔑 GitHub API Rate Limits

The free GitHub API allows 60 requests/hour. For higher limits:

1. Create a GitHub Personal Access Token
2. Add it to your environment variables:
   ```env
   VITE_GITHUB_TOKEN=your_token_here
   ```

## 🎨 Color Scheme

| Color     | Light Mode | Dark Mode |
|-----------|------------|-----------|
| Primary   | #3b82f6    | #60a5fa   |
| Secondary | #8b5cf6    | #a78bfa   |
| Accent    | #10b981    | #34d399   |
| Background| #ffffff    | #0f172a   |
| Text      | #1f2937    | #f1f5f9   |

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📬 Contact

**Sai Trivedi**
- Email: saitrivedi61@gmail.com
- LinkedIn: [linkedin.com/in/saitrivedi](https://linkedin.com/in/saitrivedi)
- GitHub: [github.com/si6104](https://github.com/si6104)

---

Built with ❤️ using React and Tailwind CSS
