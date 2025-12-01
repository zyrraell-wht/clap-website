# CLAP Fashion Website

A sophisticated fashion brand website inspired by Vogue's editorial design, featuring bilingual support (English/Russian) and a complete content management system.

![CLAP Logo](logo.svg)

## Features

- ✨ **Vogue-Inspired Design** - Editorial layout with elegant typography
- 🌍 **Bilingual Support** - English and Russian languages with instant switching
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile
- 📝 **Articles System** - Complete blog with full article pages
- 🛍️ **Product Showcase** - Editorial-style product grid
- 🎨 **Custom Branding** - Libre Baskerville logo font with Outfit headings

## Typography

- **Logo:** Libre Baskerville (Regular, serif)
- **Headings:** Outfit (Sans-serif)
- **Body:** System fonts for optimal performance

## Pages

- `index.html` - Home page with hero, products, articles, and contact
- `about.html` - About CLAP and founder information
- `article.html` - Dynamic article page template

## Quick Start

1. Clone this repository
2. Open `index.html` in your browser
3. No build process required - pure HTML, CSS, and JavaScript

## Deployment

See [`DEPLOYMENT.md`](DEPLOYMENT.md) for complete Vercel deployment instructions.

### Quick Deploy to Vercel

```bash
npm install -g vercel
cd clap-website
vercel
```

## Language Support

The website automatically detects and remembers language preference using localStorage.

- **EN** - English
- **РУ** - Russian (Русский)

All content including navigation, product categories, and articles is fully translated.

## Project Structure

```
clap-website/
├── index.html          # Home page
├── about.html          # About page
├── article.html        # Article template
├── css/
│   └── style.css      # All styles
├── js/
│   └── main.js        # JavaScript for interactivity & translations
├── logo.svg           # CLAP logo
├── .gitignore         # Git ignore rules
├── DEPLOYMENT.md      # Vercel deployment guide
└── README.md          # This file
```

## Technologies

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript** - No dependencies
- **Google Fonts** - Outfit & Libre Baskerville

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome)

## Development

No build tools required. Simply edit the HTML, CSS, or JavaScript files and refresh your browser.

To modify translations, edit the `translations` object in [`js/main.js`](js/main.js).

## License

© 2025 CLAP. All rights reserved.

## Contact

- **Email:** info@clap.am
- **Phone:** +374 XX XX XX XX
- **Instagram:** [@clap](https://instagram.com/clap)
- **Facebook:** [CLAP](https://facebook.com/clap)

---

**Built with ❤️ for modern fashion**