# Skill Navigator project guide

Skill Navigator is a website that helps you decide what to learn and in what order. Search for a skill such as **Web Development**, and the site shows a learning roadmap as an interactive mind map. You can explore the topics, find related YouTube playlists, and download the roadmap as a JSON file.

The project ships with five roadmaps: Web Development, React, Data Science, Cyber Security, and Node.js Backend Development. These learning paths are written in JSON files. The search looks up a matching roadmap from that set. YouTube supplies related playlists when the backend has an API key.

## Technology stack

| Technology | What it does here |
| --- | --- |
| React and JSX | Build the pages and reusable parts such as navigation, forms, and skill cards. JSX lets you describe the screen inside a JavaScript component. |
| React Router | Switches pages inside React and handles URLs such as `/roadmap.html` and `/display.html?skill=react`. |
| Tailwind CSS and page styles | Tailwind utilities handle common layout rules. Page CSS preserves the original colors, animations, and responsive design. |
| Vite | Runs the frontend during development and builds it into the `frontend/dist/` folder. |
| Node.js and Express | Run the backend. Express receives requests from React and sends back data. |
| MongoDB | Stores accounts, active sessions, and password reset information. |
| JWT and HTTP-only cookies | A signed JSON Web Token (JWT) identifies a signed-in session. The browser sends it back in a cookie when it calls the backend. |
| Mind Elixir | Draws the interactive roadmap from nested JSON topics. |
| YouTube Data API and Nodemailer | The YouTube API provides related playlists. Nodemailer sends password reset links through a configured email server. |

## How the project is organized

| File or folder | What to look for |
| --- | --- |
| [`frontend/index.html`](frontend/index.html) | The single HTML entry file that loads React. |
| [`frontend/src/main.jsx`](frontend/src/main.jsx) and [`App.jsx`](frontend/src/App.jsx) | Start React and match URLs to JSX pages. The existing `.html` URLs are kept as React routes. |
| [`frontend/src/pages/`](frontend/src/pages/) | Home, roadmap search, results, signup, sign-in, and password reset screens. |
| [`frontend/src/components/`](frontend/src/components/) | Reusable parts such as the FAQ, navigation bar, form fields, map, and playlist cards. |
| [`frontend/src/api.js`](frontend/src/api.js) | Sends account, playlist, and roadmap requests to Express. |
| [`frontend/src/styles/`](frontend/src/styles/) | Tailwind setup and page styles. |
| [`backend/roadmaps/`](backend/roadmaps/) | Contains the roadmap JSON files. Each file describes topics and subtopics. |
| [`backend/server.js`](backend/server.js) | Starts Express, mounts API routes, and serves the built React app. |
| [`backend/routes/`](backend/routes/) | Connects each API URL and request method to its controller. |
| [`backend/controllers/`](backend/controllers/) | Handles incoming requests and decides what response to return. |
| [`backend/models/`](backend/models/) | Reads and writes user and session records in MongoDB. |
| [`backend/services/`](backend/services/) | Handles JWT signing, password hashing, email, and YouTube requests. |
| [`backend/config/database.js`](backend/config/database.js) | Connects to MongoDB and creates indexes for unique emails and session expiration. |

The project follows **MVC**, short for Model, View, Controller. The **model** handles stored data, the **view** is the React screen, and the **controller** handles a request. For example, the login view sends an email and password to the login route. The controller checks those details using the user model and sends back a session cookie.

## Architecture and data flow

```text
Browser (React views and React Router)
  |
  |-- Show a roadmap --> Express roadmaps API --> Backend JSON --> Mind Elixir draws the map
  |-- Download roadmap --> Express sends a JSON attachment
  |
  |-- Get playlists --> Express route --> Playlist controller
  |                      --> Keyword rules + YouTube service --> YouTube Data API v3
  |                      <-- Playlist titles, thumbnails, channels, and links
  |
  |-- Sign in or get profile --> Express route --> Accounts controller
  |                               --> User and session models --> MongoDB
  |                               <-- JWT cookie or profile data
  |
  |-- Request a password reset --> Accounts controller
                                     --> MongoDB stores reset information
                                     --> Email service sends the reset link
```

During development, the browser loads the React app from Vite, which forwards requests under `/api` to Express. In the production setup, Express serves both the built React app and the API. React renders the pages. Express handles the requests that need account storage, email, or a private API key.

## Are we using YouTube, Gemini, or an AI agent?

| Question | What the current code does |
| --- | --- |
| Are we using the YouTube Data API? | **Yes.** The Express backend calls the YouTube Data API v3 search endpoint and asks for playlists. It returns playlist details for React to display. |
| Are we using the Gemini API? | **No.** The app sends no prompts to Gemini. The configured Google API key is used for YouTube Data API requests. |
| Have we built an AI agent? | **No.** The backend follows a fixed sequence of JavaScript steps each time someone opens a roadmap. There is no AI model choosing actions or generating learning paths. |
| Where do the roadmaps come from? | The roadmap JSON files already contain the learning paths. React loads the matching file and Mind Elixir draws it. |
| Are the playlists personalized? | They are based on the selected roadmap and YouTube's relevance ordering. The playlist request does not use the user's account, interests, or viewing history. |

The home page FAQ mentions AI features as upcoming. The playlist suggestions currently come from keyword rules and YouTube search.

For example, when you search for **React**, the app opens `/display.html?skill=react` and draws the map from [`react.json`](backend/roadmaps/react.json). The browser also calls `/api/playlists?skill=react`. The backend walks the roadmap's topics, keeps words that match its keyword rules, and uses up to three of them as queries. One query is `react full course tutorial complete`. The [YouTube service](backend/services/youtube.js) asks YouTube for related playlists and sends the results back to React. The [keyword rules](backend/keywords.js) are ordinary JavaScript, so an individual term can be broad even when it passes the filter.

## What happens when you search for a skill

1. Enter a skill on the roadmap search page. React Router opens the results page with the skill in the URL.
2. React fetches the matching roadmap from `GET /api/roadmaps?skill=react`. Mind Elixir draws its topics and subtopics as a map.
3. The browser asks Express for playlists. Express selects keywords from the roadmap and contacts YouTube using the backend API key. It caches successful results for ten minutes.
4. React shows the playlist cards next to the map. With no YouTube API key configured, the backend provides curated course videos for React to display as cards.
5. The **Download Roadmap** button requests a JSON attachment from Express. The map and download work independently of the YouTube request.

## What happens when you sign in

1. On signup, Express validates the form and stores your email, name, and a salted password hash in MongoDB. A hash is a value derived from your password that the server can check later.
2. When you sign in, Express checks your password and puts a signed JWT in an HTTP-only cookie. Browser JavaScript cannot read that cookie.
3. When React asks for your profile, the browser includes the cookie. Express verifies the JWT signature and expiration, then checks that its session is still active in MongoDB.
4. Signing out clears the cookie and removes the session record. A successful password reset changes the password hash and invalidates previous sessions.

The roadmap content lives in the project JSON files. MongoDB holds account and session data. Existing Firebase accounts were not migrated.

## Main API endpoints

| Method and path | What it does |
| --- | --- |
| `GET /api/roadmaps?skill=react` | Loads the roadmap for a skill. Omit `skill` to list available roadmaps. |
| `GET /api/roadmaps/download?skill=react` | Downloads the roadmap as a JSON file. |
| `GET /api/playlists?skill=react` | Gets playlists for a supported skill. |
| `POST /api/auth/register` | Creates an account. |
| `POST /api/auth/login` | Checks credentials and sets the JWT cookie. |
| `GET /api/auth/profile` | Returns the signed-in profile or an empty user value. |
| `POST /api/auth/logout` | Ends the session and clears the cookie. |
| `POST /api/auth/request-reset` | Requests a password reset email. |
| `POST /api/auth/reset-password` | Uses the reset link to set a new password. |

## Run it locally

Use Node.js 22.12 or newer. From the project folder, install dependencies and create your local environment file.

```powershell
npm.cmd ci
Copy-Item .env.example .env
node -p "require('crypto').randomBytes(32).toString('hex')"
```

Put the generated value in `JWT_SECRET` in `.env` and set `MONGODB_URI` to your local MongoDB or Atlas connection string. Set `YOUTUBE_API_KEY` to enable playlist cards. Password reset emails require `SMTP_URL`, `MAIL_FROM`, and `APP_ORIGIN`. Keep `.env` private.

Open one terminal in `backend/` and another in `frontend/`. Run `npm.cmd run dev` in each and open the URL printed by Vite. Both commands use the dependencies installed at the project root. From the project root, you can also run `npm.cmd run dev:api` for the backend and `npm.cmd run dev` for the frontend.

To serve the production build locally, run `npm.cmd run build`, then `npm.cmd start` from the project root. See the [README](README.md) for deployment settings.
