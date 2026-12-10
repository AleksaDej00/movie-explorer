# Movie Explorer

A responsive movie discovery app built with React, TypeScript and Vite, powered by [The Movie Database (TMDB)](https://www.themoviedb.org) API. Browse what's trending, search the catalogue, filter by genre, read movie details and save favorites.

**Live demo:** https://your-app.vercel.app

![Movie Explorer home page](docs/screenshots/home.png)

## Screenshots

| Browse and filter                                                   | Movie details                                             |
| ------------------------------------------------------------------- | --------------------------------------------------------- |
| ![Browse page with search and filters](docs/screenshots/browse.png) | ![Movie details page](docs/screenshots/movie-details.png) |

| Favorites                                         | Mobile                                                                |
| ------------------------------------------------- | --------------------------------------------------------------------- |
| ![Favorites page](docs/screenshots/favorites.png) | <img src="docs/screenshots/mobile.png" width="300" alt="Mobile view"> |

## Features

- Home page with trending and top-rated movies
- Search movies by title, with debounced input so the API is not called on every key press
- Filter by genre and sort by popularity, rating or release date
- Pagination
- Search text, filters and page are stored in the URL, so the back button and shared links work
- Movie details page with backdrop, poster, tagline, runtime, genres, overview and top cast
- Favorites list saved in `localStorage`
- Loading skeletons while data is fetched
- Error messages with a "Try again" button
- "Page not found" screen, also shown for movie IDs that don't exist
- Responsive layout for phones and desktops

## Tech stack

- React 18 and TypeScript
- Vite
- React Router
- TMDB REST API (using `fetch`)
- Context API with `useReducer` for favorites
- CSS with custom properties
- Deployed on Vercel

## Key decisions

- **One place for all API calls.** Every request goes through a single `request` function in `src/api/tmdb.ts`. It builds the URL, adds the API key and turns failed responses into a typed `ApiError`, so the rest of the app never deals with raw `fetch` details.
- **A reusable `useFetch` hook.** It tracks `data`, `loading` and `error` for any async call, and offers a `reload` function for the retry button. It cancels outdated requests with `AbortController` in the effect cleanup, so a slow old response can never overwrite a newer one.
- **Debounced search.** A small `useDebounce` hook waits until the user stops typing before the URL and the request change.
- **State in the URL.** Browse uses `useSearchParams` for the query, genre, sort and page. Pages are shareable, and the back button restores the previous search.
- **Working around API limits.** TMDB's search endpoint can't filter by genre or sort, so those controls are disabled while searching, and the page explains why. When sorting by rating or release date, the discover request adds a minimum vote count or a release date limit, so results aren't dominated by obscure or unreleased titles.
- **Typed data.** Movies, details, genres and the paginated response envelope all have TypeScript types. Missing images are typed as `string | null`, which forces every image to handle the missing case.
- **Favorites with Context + `useReducer`.** Only the fields needed to display a card are saved to `localStorage`, and the saved data is validated when loaded.
- **Secrets in environment variables.** The API key is read from `VITE_TMDB_API_KEY` and `.env` is ignored by Git.
- **SPA routing on Vercel.** A `vercel.json` rewrite sends every path to `index.html`, so refreshing on a route like `/movie/550` works.

## Getting started

1. Create a free account at [themoviedb.org](https://www.themoviedb.org) and request an API key (Settings, then API). Use the **API Key** (v3), not the Read Access Token.
2. Clone the project and install dependencies:

```bash
git clone https://github.com/AleksaDej00/movie-explorer.git
cd movie-explorer
npm install
```

3. Copy `.env.example` to `.env` and add your key:

```
VITE_TMDB_API_KEY=your_key_here
```

4. Start the dev server (restart it whenever you change `.env`):

```bash
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

### Deploying

Add `VITE_TMDB_API_KEY` under **Project Settings, then Environment Variables** on Vercel before deploying. Because this is a client-side app, the key is visible in the browser's network requests. That's acceptable for a read-only TMDB key in a portfolio project, but a production app would call the API through a small server instead.

## Project structure

```
src/
├── api/          tmdb.ts: all requests to the TMDB API
├── types/        TypeScript types for movies, genres, cast and paginated responses
├── hooks/        useFetch (loading, error, data) and useDebounce
├── context/      FavoritesContext (reducer + localStorage)
├── components/   Header, MovieCard, MovieGrid, MovieSection, Poster, Pagination, Loading, ErrorBox
├── pages/        Home, Browse, MovieDetails, Favorites, NotFound
├── utils/        formatting helpers (years, runtime, ratings, image URLs)
├── App.tsx       routes
├── main.tsx      providers and router
└── styles.css    layout and theme
```

## What I'd improve next

- Tests for `useFetch`, `useDebounce` and the favorites reducer (Vitest and Testing Library)
- A "watched" list next to favorites
- Trailers on the details page
- Data caching with TanStack Query
- Light theme toggle

## Credits

Movie data and images are provided by [TMDB](https://www.themoviedb.org).
This product uses the TMDB API but is not endorsed or certified by TMDB.

## Author

**Aleksa**

- GitHub: [AleksaDej00](https://github.com/AleksaDej00)
- LinkedIn: https://www.linkedin.com/in/aleksa-dejanovic
