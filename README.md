# Juice WRLD API - Cloudflare Pages Deployment

A modern, responsive Vue 3 + Quasar frontend for the [Juice WRLD API](https://juicewrldapi.com), deployed on Cloudflare Pages.

## Features

- 🎵 Browse 2,700+ Juice WRLD songs (released, unreleased, unsurfaced)
- 🔍 Advanced filtering by category, era, and search
- 📊 Statistics dashboard with category/era distribution
- 🎧 Built-in audio player with queue management
- 🌙 Dark/Light mode with system preference detection
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ PWA support (installable, offline-ready)
- 🚀 Deployed on Cloudflare Pages with edge caching

## Tech Stack

- **Framework**: Vue 3 + TypeScript
- **UI Library**: Quasar Framework v2
- **State Management**: Pinia
- **Routing**: Vue Router 5 (history mode)
- **HTTP Client**: Axios
- **Build Tool**: Vite (via Quasar CLI)
- **Deployment**: Cloudflare Pages

## Project Structure

```
src/
├── boot/
│   └── api.ts           # Axios instance & API types
├── components/
│   └── SongCard.vue     # Reusable song card component
├── layouts/
│   └── MainLayout.vue   # Main layout with header/footer
├── pages/
│   ├── IndexPage.vue    # Home page with stats & featured songs
│   ├── SongsPage.vue    # Browse songs with filters
│   ├── StatsPage.vue    # Statistics dashboard
│   ├── PlayerPage.vue   # Audio player with queue
│   ├── AboutPage.vue    # About & links
│   └── ErrorNotFound.vue # 404 page
├── router/
│   └── routes.ts        # Route definitions
├── stores/
│   └── songs.ts         # Pinia store for songs/stats
├── App.vue
└── main.ts

public/
├── _headers             # Cloudflare Pages headers
├── _redirects           # SPA fallback redirects
├── manifest.json        # PWA manifest
├── favicon.ico
└── icons/               # PWA icons

wrangler.toml            # Cloudflare Pages config
quasar.config.ts         # Quasar configuration
```

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Build for Cloudflare Pages (copies _headers & _redirects)
npm run build:cf

# Type checking
npm run typecheck

# Lint
npm run lint
```

## Cloudflare Pages Deployment

### Option 1: Git Integration (Recommended)

1. Push this repository to GitHub/GitLab
2. Go to [Cloudflare Pages](https://dash.cloudflare.com/pages)
3. Click "Create a project" → "Connect to Git"
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist/spa`
   - **Root directory**: `/` (or `juicewrld-api` if in subfolder)
6. Add environment variables (optional):
   - `API_BASE` = `https://juicewrldapi.com/juicewrld`
7. Click "Save and Deploy"

### Option 2: Wrangler CLI

```bash
# Install Wrangler
npm install -g wrangler

# Login
wrangler login

# Deploy
npm run build:cf
wrangler pages deploy dist/spa --project-name=juicewrld-api
```

### Option 3: Direct Upload

1. Run `npm run build:cf`
2. Go to Cloudflare Pages dashboard
3. Click "Create a project" → "Direct Upload"
4. Drag and drop the `dist/spa` folder

## Configuration

### quasar.config.ts

Key settings for Cloudflare Pages:
- `build.distDir: 'dist/spa'` - Output directory
- `build.vueRouterMode: 'history'` - Clean URLs
- `ssg.clientSideRenderingRoutes` - Dynamic routes rendered client-side

### public/_headers

Sets caching headers:
- Static assets: 1 year immutable cache
- HTML: No cache (served fresh)

### public/_redirects

SPA fallback: `/* /index.html 200`

### wrangler.toml

```toml
name = "juicewrld-api"
compatibility_date = "2024-12-01"
pages_build_output_dir = "dist/spa"
```

## API Integration

The app connects to the official Juice WRLD API at `https://juicewrldapi.com/juicewrld/`:

- `GET /stats/` - Catalog statistics
- `GET /songs/` - Paginated song list (supports `page`, `page_size`, `category`, `era`, `search`)
- `GET /songs/:id/` - Single song details
- `GET /categories/` - Available categories
- `GET /eras/` - Available eras
- `GET /files/download/?path=` - File download/streaming

## PWA Features

- Installable on mobile/desktop
- Offline-capable (via Workbox)
- App shortcuts for quick navigation
- Custom theme color

## License

This is an unofficial fan project. Data sourced from [juicewrldapi.com](https://juicewrldapi.com).
Not affiliated with Juice WRLD's estate or label.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint` and `npm run typecheck`
5. Submit a PR

## Support

- [Original API](https://juicewrldapi.com)
- [API Documentation](https://juicewrldapi.com/api-docs)
- [Report Issues](https://github.com/yourusername/juicewrld-cloudflare/issues)# Cloudflare Pages deploy trigger
