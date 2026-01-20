# BotsAre.Live - AI Chatbot Demo Showcase

A modern web application showcasing 104 AI-powered chatbots across 17 industries. Built with React, TypeScript, and Tailwind CSS.

## Features

- **104 Bot Demos**: Interactive demos for customer support, e-commerce, healthcare, banking, and more
- **17 Industry Categories**: Organized by industry for easy discovery
- **Live Chat Widget**: Integrated Tiledesk widget for real-time bot interactions
- **Search & Filter**: Find bots by name, description, or category
- **Responsive Design**: Works on desktop, tablet, and mobile

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- React Router
- Lucide React Icons
- Tiledesk Chat Widget

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/     # Reusable UI components
├── data/          # Bot catalog and configuration
├── hooks/         # Custom React hooks
├── lib/           # Utility functions
├── pages/         # Page components
├── App.tsx        # Main app with routing
├── main.tsx       # Entry point
└── index.css      # Global styles
```

## Pages

- `/` - Homepage with featured bots and industry overview
- `/explore` - Browse all 104 bots with search and filters
- `/industry/:slug` - Industry-specific page with related bots
- `/bot/:slug` - Individual bot detail page
- `/learn` - Educational content about AI chatbots

## Configuration

The Tiledesk widget is configured in `src/data/botCatalog.ts`:

```typescript
export const TILEDESK_CONFIG = {
  projectId: '696b061729d6bf001362cd89',
  baseUrl: 'https://app.botsare.live',
  widgetUrl: 'https://app.botsare.live/widget/launch.js'
};
```

## Importing to Lovable

This project is configured for direct import into Lovable:

1. Push to GitHub
2. In Lovable, click "Import from GitHub"
3. Select this repository
4. Lovable will detect the Vite + React setup automatically

## License

MIT

## Credits

- Powered by [Tiledesk](https://tiledesk.com)
- Built by [DevResQ](https://devresq.io)
