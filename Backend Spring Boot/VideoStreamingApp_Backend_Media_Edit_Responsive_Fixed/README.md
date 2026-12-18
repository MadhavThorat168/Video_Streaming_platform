# Video Streaming App Backend

Spring Boot backend for a Netflix-style video streaming application with JWT authentication,
admin-only content management, subscription-based playback, profiles with secure photo upload, watchlists, watch history,
likes, reviews, shares, notifications, payments, and streaming-session limits.

## Requirements

- Java 17
- Maven 3.9+
- MySQL 8+
- Postman

## Run

1. Start MySQL.
2. Update `DB_USERNAME` and `DB_PASSWORD`, or use the defaults in
   `src/main/resources/application.properties`.
3. Run:

```powershell
mvn spring-boot:run
```

The application creates `video_streaming_db`, creates all required tables, and seeds categories,
subscription plans, and the default administrator.

Default admin credentials:

```text
Email: admin@gmail.com
Password: admin123
```

Change `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `JWT_SECRET` before deploying.

## Security Model

- `/api/auth/**`: registration and login only.
- `/api/admin/**`: JWT with `ADMIN` role; uploads and all content management live here.
- `/api/content/**`: authenticated catalogue browsing.
- `/api/user/**`: authenticated user operations.
- `/api/user/media/**`: authenticated playback with an active subscription.

Uploaded videos are stored in `uploads/videos`. Profile photos are stored separately in
`uploads/profile-photos`; only the profile owner can upload or read them. Profile photos accept
JPG, PNG, or WEBP files up to 5 MB.

Profile-sensitive catalogue and protected-media requests require `X-Profile-Id`. The backend
verifies that the profile belongs to the JWT user and filters or denies content using the
profile's `ageRatingPreference`. Admin endpoints remain profile-independent.

## Postman

Import `postman/VideoStreamingApp.postman_collection.json`.

See `postman/AGE_RATING_TEST_GUIDE.md` for the KIDS, TEEN, ADULT, and ALL access matrix test.

Run requests in this order:

1. `Authentication / Register User`
2. `Authentication / Admin Login`
3. `Content / List Plans`
4. `Admin / Upload Media File`
5. `Admin / Create Video`
6. `User / List Profiles`
7. `User / Upload Profile Photo`
8. `User / Subscribe`
9. The remaining watchlist, playback, like, review, and share requests

Login requests automatically save `userToken` and `adminToken`. List/create requests also save
IDs such as `profileId`, `planId`, `videoId`, `seasonId`, `sessionId`, and `notificationId`.
