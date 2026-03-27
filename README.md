# Personal Portfolio Template

> This is a personal website template for showcasing research papers, projects, and CV.

Built with React + Vite, ready for deployment on GitHub Pages.

## Features

- **Home** - Personal introduction with recent work and news
- **CV** - Education, work experience, internships, awards, and skills
- **Research** - Academic publications with detailed article pages
- **Projects** - Project showcase with technology tags
- **Blog** - Blog posts with external links

## Tech Stack

- **Frontend**: React 18 + Vite 5
- **Routing**: React Router 6
- **Styling**: CSS Modules with CSS Variables
- **Deployment**: GitHub Pages

## Project Structure

```
├── public/
│   └── images/          # Static images
├── src/
│   ├── components/      # Reusable components
│   ├── data/            # JSON data files
│   ├── pages/           # Page components
│   ├── utils/           # Utility functions
│   └── App.jsx          # Main app component
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Navigate to project directory
cd YOUR_REPO

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

```bash
npm run deploy
```

## Customization

All content is stored in JSON files under `src/data/`:

- `profile.json` - Personal information
- `education.json` - Education history
- `experiences.json` - Work experience
- `internships.json` - Internship experience
- `research.json` - Research papers
- `projects.json` - Project portfolio
- `blog.json` - Blog posts
- `awards.json` - Awards and honors
- `skills.json` - Skills
- `news.json` - Recent news/updates

### Adding Images

1. Place your images in the `public/images/` directory
2. Reference them in your JSON files with paths like `/images/your-image.jpg`

## License

MIT License

## Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)