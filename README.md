# 🚀 TechGraph

### See how your knowledge connects.

TechGraph is a visual knowledge management platform designed to help you organize information, connect related concepts, and explore knowledge through an interactive graph.

Instead of keeping information in isolated notes or folders, TechGraph helps you build meaningful relationships between ideas and visualize how everything connects.

<p align="center">
  <a href="https://tech-graph-eight.vercel.app">
    <strong>🌐 Live Demo</strong>
  </a>
  &nbsp; • &nbsp;
  <a href="https://github.com/sabin-vv/tech-graph">
    <strong>💻 GitHub Repository</strong>
  </a>
</p>

---

## ✨ Features

### 🧠 Knowledge Management

- Create, edit, and organize knowledge entries.
- Add detailed descriptions and relevant information.
- Categorize knowledge using tags.
- Attach useful external resources.
- Maintain relationships between concepts.

### 🕸️ Interactive Knowledge Graph

- Visualize relationships between knowledge entries.
- Explore connected concepts through a graph interface.
- Understand how different topics relate to one another.
- Navigate your knowledge network visually.

### 🔍 Search & Discovery

- Search for knowledge entries.
- Filter and sort information.
- Quickly discover related concepts.
- Navigate your knowledge collection efficiently.

### 🌍 Internationalization

- Multi-language interface support.
- Switch between supported languages.
- Localized interface content using internationalization.

### 🎨 Appearance Customization

- Light and Dark themes.
- Multiple accent color choices.
- Customize the interface to match your preferences.

### 🔐 Authentication

- Secure authentication using Google OAuth.
- Session management with Better Auth.
- Protected application functionality.

### 📱 Responsive Design

- Responsive interface for desktop and mobile devices.
- Adaptive layouts for different screen sizes.
- Mobile-friendly navigation and interactions.

---

## 🛠️ Tech Stack

| Category         | Technologies               |
| ---------------- | -------------------------- |
| Frontend         | Next.js, React, TypeScript |
| Styling          | Tailwind CSS               |
| API              | GraphQL                    |
| Client-side Data | Apollo Client              |
| Backend          | Node.js, Express.js        |
| Database         | PostgreSQL                 |
| ORM              | Prisma                     |
| Authentication   | Better Auth, Google OAuth  |
| Caching          | Redis                      |
| Deployment       | Vercel, Render             |

---

## 🏗️ Architecture

TechGraph follows a client-server architecture.

```text
                 ┌──────────────────────┐
                 │       User           │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   Next.js Frontend   │
                 │   React + TypeScript │
                 └──────────┬───────────┘
                            │
                            │ GraphQL
                            ▼
                 ┌──────────────────────┐
                 │   Node.js Backend    │
                 │   Express + Apollo   │
                 └──────────┬───────────┘
                            │
                ┌───────────┼────────────┐
                ▼           ▼            ▼
          PostgreSQL     Redis       Better Auth
            Prisma                    OAuth
```

### Architecture Overview

- **Frontend:** Provides the user interface and interactive knowledge exploration experience.
- **GraphQL:** Handles communication between the frontend and backend.
- **Backend:** Processes application requests and business logic.
- **PostgreSQL:** Stores application data.
- **Prisma:** Provides database access and ORM functionality.
- **Redis:** Supports caching and other backend operations.
- **Better Auth:** Handles authentication and OAuth integration.

---

## 🚀 Getting Started

Follow these steps to run TechGraph locally.

### Prerequisites

Make sure you have the following installed:

- Node.js 22+
- npm
- PostgreSQL
- Redis

You will also need Google OAuth credentials if you want to test Google authentication.

### 1. Clone the repository

```bash
git clone https://github.com/sabin-vv/tech-graph.git

cd tech-graph
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the frontend project root.

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Add the environment variables required by your backend in its own environment configuration.

Typical backend configuration includes:

```env
NODE_ENV=development

PORT=4000

DATABASE_URL=your_postgresql_connection_string
DIRECT_URL=your_direct_database_connection_string

REDIS_URL=your_redis_connection_string

BETTER_AUTH_URL=http://localhost:4000
BETTER_AUTH_SECRET=your_auth_secret

CLIENT_URL=http://localhost:3000

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

**Important:** Use your actual backend environment variable names and configuration. Never commit `.env` files or expose credentials in the repository.

### 4. Start the frontend

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 5. Start the backend

Navigate to the backend repository and follow its installation and startup instructions.

The frontend should be configured to communicate with your local backend.

---

## 🌐 Live Deployment

TechGraph is deployed using:

| Service | Purpose             |
| ------- | ------------------- |
| Vercel  | Frontend hosting    |
| Render  | Backend hosting     |
| Neon    | PostgreSQL database |
| Upstash | Redis               |

**Live Application:**
[https://tech-graph-eight.vercel.app](https://tech-graph-eight.vercel.app)

---

## 📸 Screenshots

Add your actual application screenshots here to showcase the interface.

| Dashboard                | Knowledge Details        |
| ------------------------ | ------------------------ |
| Add dashboard screenshot | Add knowledge screenshot |

| Internationalization    | Appearance Settings  |
| ----------------------- | -------------------- |
| Add language screenshot | Add theme screenshot |

| Mobile View           |
| --------------------- |
| Add mobile screenshot |

---

## 🗺️ Future Improvements

Some areas I plan to continue improving:

- Enhance graph visualization and layout.
- Improve graph interactions and navigation.
- Expand knowledge discovery capabilities.
- Improve the overall user experience.
- Add more customization options.

---

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome!

If you find an issue or have an idea for improvement:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

---

## 📄 License

Add your preferred open-source license here. Until a license is added, the repository does not explicitly grant permission for reuse or redistribution.

---

## 👨‍💻 Author

**Sabin VV**

Full Stack Developer

- GitHub: [@sabin-vv](https://github.com/sabin-vv)
- Portfolio: [Visit Portfolio](https://portfolio.vvsabin.workers.dev/work)
- Project: [TechGraph Live](https://tech-graph-eight.vercel.app)

---

<p align="center">
  ⭐ If you find TechGraph interesting, consider giving the repository a star!
</p>

<p align="center">
  <strong>Move beyond storing information. Start understanding how everything connects.</strong>
</p>
