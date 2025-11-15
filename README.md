# Vietnamese Handicraft Chatbot

> A modern chatbot application built with React, TypeScript, and Chainlit

[![React](https://img.shields.io/badge/React-18.3-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## ✨ Features

- 💬 **Real-time Chat** - WebSocket-based messaging with streaming
- 📁 **File Support** - Audio, Video, PDF, Images, Dataframes
- 🎨 **Rich Content** - Markdown, LaTeX, Code highlighting, Charts
- 🌓 **Theme Toggle** - Dark/Light mode
- 🔐 **Authentication** - OAuth 2.0 flow
- 🌍 **i18n Ready** - Multi-language support
- 📱 **Responsive** - Mobile-first design

## 🛠️ Tech Stack

**Core:** React 18 • TypeScript 5 • Vite 5 • React Router  
**State:** Recoil • SWR • React Hook Form + Zod  
**UI:** Tailwind CSS • Radix UI • Lucide Icons  
**Content:** Markdown • KaTeX • Highlight.js • Plotly  
**Tools:** Vitest • ESLint • Prettier

## 🚀 Quick Start

**Prerequisites:** Node.js ≥16.x, pnpm

```bash
# Clone and install
git clone <repository-url>
cd chatbot-boilderplate-frontend
pnpm install

# Start dev server
pnpm dev  # → http://localhost:5173
```

## 📝 Scripts

| Command        | Description          |
| -------------- | -------------------- |
| `pnpm dev`     | Start dev server     |
| `pnpm build`   | Build for production |
| `pnpm preview` | Preview build        |
| `pnpm lint`    | Lint code            |
| `pnpm format`  | Format code          |
| `pnpm test`    | Run tests            |

## 📁 Project Structure

```
src/
├── api/           # API client
├── components/    # React components
│   ├── chat/     # Chat UI
│   ├── Elements/ # Media viewers
│   └── ui/       # Reusable components
├── hooks/        # Custom hooks
├── pages/        # Route pages
├── state/        # Recoil atoms
└── types/        # TypeScript types
```

## 🏗️ Architecture

**State Management**

- Recoil for global state
- SWR for data fetching
- React Hook Form for forms

**Routes**

- `/` - Main chat
- `/thread/:id` - Thread view
- `/element/:id` - Media viewer
- `/login` - Auth page

**API**

- Built on Chainlit React Client
- WebSocket for real-time
- REST API for CRUD
- Auto authentication

## 🧪 Testing

```bash
pnpm test
```

## 🔐 Security

- OAuth 2.0 authentication
- Token-based sessions
- Security patches via `pnpm overrides`

## 🌐 Deployment

```bash
# Build
pnpm build

# Output in dist/
```

**Deploy to:**

- Vercel / Netlify / GitHub Pages
- Docker containers
- Traditional servers (Nginx, Apache)

## 📄 License

MIT License - see [LICENSE](LICENSE) file

## 👥 Contributors

Built with ❤️ by UIT Pre-Graduation Project Team

---

**Questions?** Open an issue or contact the team.
