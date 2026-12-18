# FrameHouse -- Video Streaming Platform

A full-stack video streaming application built with **React** and
**Spring Boot**. The application provides a streaming-style experience
for browsing movies and web series, managing user profiles, maintaining
watch activity, handling subscriptions, and administering catalogue
content.

> This README is based on an inspection of the supplied frontend and
> backend source-code archives. Features and setup instructions below
> reflect the files present in those archives.

## Table of Contents

-   [Project Overview](#project-overview)
-   [Technology Stack](#technology-stack)
-   [Project Structure](#project-structure)
-   [Features](#features)
-   [Application Architecture](#application-architecture)
-   [Prerequisites](#prerequisites)
-   [Getting Started](#getting-started)
    -   [1. Clone the repository](#1-clone-the-repository)
    -   [2. Configure and start MySQL](#2-configure-and-start-mysql)
    -   [3. Configure and run the
        backend](#3-configure-and-run-the-backend)
    -   [4. Configure and run the
        frontend](#4-configure-and-run-the-frontend)
-   [Authentication and
    Authorization](#authentication-and-authorization)
-   [API Overview](#api-overview)
-   [Media Playback](#media-playback)
-   [Postman Collection](#postman-collection)
-   [Environment Configuration](#environment-configuration)
-   [Development Commands](#development-commands)
-   [Security Notes](#security-notes)
-   [Future Improvements](#future-improvements)

## Project Overview

FrameHouse is a full-stack video streaming platform with separate user
and administrator experiences.

Users can register and sign in, create and select profiles, browse
available content, search for titles, manage a watchlist, save viewing
progress, and manage subscriptions. Administrators can manage videos,
categories, series, episodes, subscription plans, users, payments, and
streaming activity.

The frontend communicates with the backend through REST APIs. The
backend handles authentication, authorization, business logic, database
operations, and protected media access.

## Technology Stack

### Frontend

-   React 19
-   JavaScript (ES modules) and JSX
-   Vite
-   React Router
-   Axios
-   React Context API
-   React Toastify
-   Lucide React

### Backend

-   Java 17
-   Spring Boot 3.3.5
-   Spring Web
-   Spring Security
-   Spring Data JPA
-   Hibernate
-   Bean Validation
-   JWT (JJWT 0.12.6)
-   MySQL
-   Razorpay Java SDK
-   Maven

## Project Structure

The repository is organized into separate frontend and backend
applications. If your local folder names differ, adjust the `cd`
commands in the setup section accordingly.

``` text
Video_Streaming_Platform/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   └── admin/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── Backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/videostreaming/
│   │       │   ├── config/
│   │       │   ├── controller/
│   │       │   ├── dto/
│   │       │   ├── entity/
│   │       │   ├── exception/
│   │       │   ├── repository/
│   │       │   └── ...
│   │       └── resources/
│   │           └── db/
│   │               ├── schema.sql
│   │               └── migration/
│   ├── postman/
│   └── pom.xml
│
└── README.md
```

## Features

### User Features

-   User registration and login.
-   JWT-based authenticated sessions.
-   Multiple user profiles.
-   Profile photo upload and retrieval.
-   Profile age-rating preferences.
-   Browse published movies and web series.
-   Browse content by category and content type.
-   Search videos and view search history.
-   View video details, seasons, episodes, and reviews.
-   Add and remove titles from a watchlist.
-   Continue watching using saved viewing progress.
-   Like and unlike videos.
-   Submit reviews.
-   Share videos and view share history.
-   View and manage subscription plans.
-   View payment history.
-   Receive notifications and mark them as read.
-   Protected video playback and streaming-session history.

### Administrator Features

-   Admin dashboard.
-   Create, view, update, and remove videos.
-   Upload video and image/media files.
-   Manage categories.
-   Manage series, seasons, and episodes.
-   Create and update subscription plans.
-   View and manage users.
-   Update user status.
-   View subscriptions and payment records.
-   View streaming sessions.
-   Moderate video reviews.

## Application Architecture

``` text
React Frontend (Vite)
        |
        | HTTP / REST API (Axios)
        | JWT Authorization header
        v
Spring Boot Backend
        |
        +---- Spring Security / JWT
        |
        +---- Controllers
        |
        +---- Service / Business Logic
        |
        +---- Spring Data JPA Repositories
        |
        v
     MySQL Database

Spring Boot Backend
        |
        +---- Local media storage
        |
        +---- Razorpay integration
```

The frontend uses a shared Axios client in `src/services/api.js`. The
client attaches the JWT bearer token to authenticated requests.
Profile-sensitive requests also send the selected profile ID in the
`X-Profile-Id` header.

## Prerequisites

Install the following before running the project:

-   Java Development Kit (JDK) 17
-   Maven 3.9 or later
-   Node.js 20 or later
-   npm
-   MySQL 8 or later
-   Git

## Getting Started

### 1. Clone the repository

``` bash
git clone https://github.com/MadhavThorat168/Video_Streaming_platform.git
cd Video_Streaming_platform
```

### 2. Configure and start MySQL

1.  Start your MySQL server.
2.  Create the database `video_streaming_db`, or use the database schema
    supplied in `Backend/src/main/resources/db/schema.sql`.
3.  Configure the database username and password using the environment
    variables described below.
4.  Apply the supplied schema and migration SQL to your database before
    starting the application.

The backend configuration sets `spring.jpa.hibernate.ddl-auto=none`;
therefore, do not assume Hibernate will create or update the tables
automatically.

### 3. Configure and run the backend

Open a terminal in the backend folder:

``` bash
cd Backend
```

Configure the backend environment variables before starting it. At
minimum, set the database connection details, a strong JWT secret, and
administrator credentials.

Example PowerShell session (replace the example values with your own
local values):

``` powershell
$env:DB_URL="jdbc:mysql://localhost:3306/video_streaming_db"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:JWT_SECRET="replace_with_a_long_random_secret_at_least_32_characters"
$env:ADMIN_EMAIL="admin@example.com"
$env:ADMIN_PASSWORD="replace_with_a_strong_admin_password"
```

Start the backend:

``` bash
mvn spring-boot:run
```

The backend is configured to run on the default Spring Boot port:

``` text
http://localhost:8080
```

### 4. Configure and run the frontend

Open a second terminal:

``` bash
cd Frontend
npm install
```

The frontend includes a Vite development proxy that forwards `/api`
requests to `http://localhost:8080`. For local development, the supplied
`.env.example` can be copied to `.env` and its API base URL can remain
empty.

PowerShell:

``` powershell
Copy-Item .env.example .env
```

Start the frontend:

``` bash
npm run dev
```

Open the local URL printed by Vite. The configured development port is:

``` text
http://localhost:5173
```

## Authentication and Authorization

The backend uses Spring Security and JWT-based authentication.

-   `POST /api/auth/register` and `POST /api/auth/login` are public
    authentication endpoints.
-   Admin endpoints under `/api/admin/**` require the `ADMIN` role.
-   Other application endpoints require authentication.
-   The frontend sends the JWT using the `Authorization: Bearer <token>`
    header.
-   User profile-sensitive requests send `X-Profile-Id`; the backend
    checks that the selected profile belongs to the authenticated user.

The backend contains an administrator seeding configuration. Set
`ADMIN_EMAIL` and `ADMIN_PASSWORD` to secure values before the first
run. Do not rely on example or development credentials in a deployed
environment.

## API Overview

The frontend's `API_MAPPING.md` contains a more detailed mapping between
frontend service functions and backend endpoints.

  -----------------------------------------------------------------------
  Module                  Base endpoint           Purpose
  ----------------------- ----------------------- -----------------------
  Authentication          `/api/auth`             Registration and login

  Content                 `/api/content`          Catalogue, search,
                                                  categories, plans,
                                                  video details

  User                    `/api/user`             Profiles,
                                                  subscriptions,
                                                  payments, watch
                                                  activity, notifications

  Admin                   `/api/admin`            Content, uploads,
                                                  categories, plans,
                                                  users and
                                                  administration

  Protected media         `/api/user/media`       Authenticated media
                                                  retrieval
  -----------------------------------------------------------------------

Examples of endpoints used by the frontend:

``` http
POST   /api/auth/register
POST   /api/auth/login

GET    /api/content/videos
GET    /api/content/videos/search?query=
GET    /api/content/categories

GET    /api/user/me
GET    /api/user/profiles
POST   /api/user/subscriptions
GET    /api/user/notifications

POST   /api/admin/videos
GET    /api/admin/users
GET    /api/admin/payments
```

For request and response details, refer to the controller classes in the
backend and `Frontend/API_MAPPING.md`.

## Media Playback

The frontend player uses an authenticated media request rather than
placing a JWT in a video URL.

The player requests protected media through Axios with the bearer token,
receives the media as a Blob, and creates a temporary object URL for the
browser video element. It also starts and ends streaming sessions and
periodically saves viewing progress.

The backend stores uploaded media in local directories configured
through properties such as `UPLOAD_DIR`, `THUMBNAIL_DIR`, `BANNER_DIR`,
and `PROFILE_PHOTO_DIR`.

This is a local/academic implementation. Downloading a complete media
file as a Blob can limit efficient seeking for large videos. A
production deployment should consider HTTP range streaming or
short-lived signed media URLs.

## Postman Collection

The backend includes a Postman collection:

``` text
Backend/postman/VideoStreamingApp.postman_collection.json
```

Import this file into Postman to test the backend APIs. The backend also
includes:

``` text
Backend/postman/AGE_RATING_TEST_GUIDE.md
```

Use the guide to test the age-rating access scenarios represented by the
project.

## Environment Configuration

### Backend

The backend reads these environment variables:

  Variable              Purpose
  --------------------- --------------------------------
  `DB_URL`              MySQL JDBC connection URL
  `DB_USERNAME`         MySQL username
  `DB_PASSWORD`         MySQL password
  `JWT_SECRET`          JWT signing secret
  `JWT_EXPIRATION_MS`   JWT expiration in milliseconds
  `ADMIN_EMAIL`         Seed administrator email
  `ADMIN_PASSWORD`      Seed administrator password
  `UPLOAD_DIR`          Video upload directory
  `THUMBNAIL_DIR`       Thumbnail directory
  `BANNER_DIR`          Banner directory
  `PROFILE_PHOTO_DIR`   Profile photo directory

Razorpay credentials must also be supplied securely through
environment-based configuration after removing any credentials committed
in source files. Never commit real keys or secrets.

### Frontend

The frontend supports:

``` env
VITE_API_BASE_URL=
```

Leave it empty for the included local Vite proxy. For a separately
hosted backend, set it to the backend base URL.

## Development Commands

### Frontend

``` bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

### Backend

``` bash
mvn spring-boot:run
mvn clean package
mvn test
```

## Security Notes

-   Do not commit `.env` files, database passwords, JWT signing secrets,
    or payment gateway secrets.
-   Rotate any credentials that have previously been committed or
    shared.
-   Use strong, unique administrator credentials.
-   Use Razorpay test credentials for local testing and configure live
    credentials only in a secure deployment environment.
-   Do not expose private media or authentication tokens through public
    URLs.
-   Configure HTTPS, production CORS rules, and secure deployment
    settings before hosting the application publicly.
-   Review uploaded files and storage permissions before deploying.

## Future Improvements

Possible areas for further development include:

-   Production-ready HTTP range-based video streaming.
-   Secure external media storage and CDN delivery.
-   Automated backend and frontend tests.
-   Deployment configuration and CI/CD.
-   Centralized application logging and monitoring.
-   More complete payment verification and webhook handling.
-   Pagination and caching for large catalogues.

------------------------------------------------------------------------

## Author

**Madhav Thorat**

GitHub: [MadhavThorat168](https://github.com/MadhavThorat168)

Repository:
[Video_Streaming_platform](https://github.com/MadhavThorat168/Video_Streaming_platform)
