# Firebase Twitter

A full-stack Twitter-like social media application built with React, TypeScript, Firebase, and Vite.

## Features

- **Authentication**: Email/password sign up and sign in, Google OAuth, email verification
- **Posts**: Create, edit, delete posts with rich text support
- **Feed**: Infinite scroll feed with real-time updates
- **Comments**: Threaded comments on posts
- **Reactions**: Like posts
- **Profiles**: User profiles with post history
- **Search**: Full-text search using Algolia
- **Settings**: User profile management

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, DaisyUI
- **State Management**: Zustand
- **Data Fetching**: TanStack React Query
- **Routing**: React Router v7
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Search**: Algolia

## Getting Started

### Prerequisites

- Node.js 18+
- Firebase project
- Algolia account (optional, for search)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
cd frontend
npm install
```

3. Configure environment variables:

Create a `.env` file in the `frontend` directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

4. Start the development server:

```bash
npm run dev
```

### Firebase Emulators (Development)

For local development, you can use Firebase emulators:

```bash
firebase emulators:start
```

The app is configured to automatically connect to local emulators in development mode.

## Project Structure

```
frontend/
├── src/
│   ├── components/     # Reusable UI components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Firebase configuration
│   ├── pages/          # Route pages
│   ├── services/       # API service layer
│   ├── state/          # Zustand stores
│   ├── types/          # TypeScript definitions
│   └── utils/          # Utility functions
├── public/             # Static assets
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## License

MIT
