# FrameHouse Video Streaming Frontend

React frontend for the provided `VideoStreamingApp_Backend_SpringBoot` project. It uses the backend's real JWT, profile, catalogue, activity, subscription, media, and administration APIs. There is no mock backend and no hardcoded user or profile ID.

## Prerequisites

- Node.js 20 or later
- npm
- Java 17 and Maven for the backend
- MySQL 8
- The provided Spring Boot backend running on `http://localhost:8080`

## Backend and MySQL

1. Start MySQL and confirm the backend credentials in `application.properties`.
2. Create/run the provided `video_streaming_db` schema if it has not already been initialized.
3. Start the Spring Boot backend.
4. The default seeded administrator is `admin@gmail.com` / `admin123`. Change these defaults outside an academic/local environment.

## Frontend Setup

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`.

The development server proxies `/api` to `http://localhost:8080`, so the frontend works locally without changing the backend CORS policy. To call a separately hosted backend directly, copy `.env.example` to `.env` and set:

```text
VITE_API_BASE_URL=https://your-backend.example.com
```

Useful checks:

```powershell
npm run build
npm run lint
```

## Login and Roles

- Registration sends only `fullName`, `email`, `mobile`, and `password`.
- Login stores `token`, `userId`, `fullName`, `email`, and `role` in `sessionStorage`.
- The selected user profile is also stored in `sessionStorage` and restored after refresh.
- Every protected Axios request sends `Authorization: Bearer <token>`.
- `USER` accounts use the viewer application. `ADMIN` accounts use the administration layout.
- Backend responses are read as `{ success, message, data }`; backend messages are displayed with Toastify.

## User Features

Published catalogue browsing, movies, web series, categories, search and search history, multiple profiles with authenticated photo upload, watchlist, continue watching, likes, reviews, shares, subscription purchase/cancellation, payments, notifications, protected playback, progress saving, and streaming-session history. Home row headings route directly to their matching catalogue pages. The navbar theme control switches between a bright violet-gradient theme and dark mode and remembers the choice in `localStorage`.

## Admin Features

Dashboard counts, media upload, video creation/edit/removal, categories, seasons, episodes, subscription plans, users, subscriptions, payments, streaming activity, and per-video review moderation. Dashboard totals are calculated from existing list endpoints; no dashboard API was invented.

## Required Spring Boot CORS Configuration

The supplied `SecurityConfig` does not enable CORS. The included Vite proxy avoids this during local development. If React and Spring Boot are served from different origins, add CORS to the backend explicitly.

In `SecurityConfig`, enable it in the security chain:

```java
import org.springframework.security.config.Customizer;

http.cors(Customizer.withDefaults())
    .csrf(csrf -> csrf.disable());
```

Add a configuration source bean:

```java
@Bean
CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration configuration = new CorsConfiguration();
    configuration.setAllowedOrigins(List.of("http://localhost:5173"));
    configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
    configuration.setAllowedHeaders(List.of("Authorization", "Content-Type"));

    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", configuration);
    return source;
}
```

This backend change was intentionally not applied by the frontend project.

## Protected Media Playback

`GET /api/user/media/{fileName}` requires a Bearer JWT and active subscription. A normal HTML `<video src>` cannot add this header. The Player therefore:

1. starts a backend streaming session;
2. downloads protected media through Axios as a Blob with the JWT header;
3. creates a temporary object URL for the HTML video element;
4. saves progress about every 15 seconds, on pause, and on completion;
5. ends the streaming session during completion or cleanup.

This is safe for an academic project but downloads the complete file before ideal seeking is available. Production-quality range streaming should use a backend-issued short-lived signed media URL or secure cookie-based media authentication. Never put the JWT in a query string.

## Verified Backend Integration Notes

- Content endpoints require authentication because only `/api/auth/**` is public.
- Backend entities use integer foreign-key fields rather than recursive JPA object relationships, so recursive JSON is not expected.
- `User.password` has `@JsonIgnore`; it is not serialized.
- Watchlist and history APIs return IDs, so the frontend enriches them through the existing video-details endpoint.
- Relative `thumbnailName` and `bannerName` values do not have a dedicated readable image endpoint. Absolute HTTP image URLs render; otherwise the UI uses the bundled cinema visual. A production backend should provide a dedicated protected/public image endpoint.
- Admin category and plan list calls currently return only `ACTIVE` records. After deactivation, an item disappears and cannot be selected for reactivation through the current list API.
- There is no global admin review-list endpoint. Review moderation is exposed from each video's existing review list.
