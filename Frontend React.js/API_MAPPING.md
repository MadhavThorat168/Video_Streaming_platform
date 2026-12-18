# Frontend to Spring Boot API Mapping

All functions use the shared Axios client in `src/services/api.js`.

## Authentication

| Frontend feature | Service function | Spring Boot endpoint |
|---|---|---|
| Register | `registerUser` | `POST /api/auth/register` |
| Login | `loginUser` | `POST /api/auth/login` |

## Content

| Frontend feature | Service function | Spring Boot endpoint |
|---|---|---|
| Published catalogue | `getVideos` | `GET /api/content/videos` |
| Search | `searchVideos` | `GET /api/content/videos/search?query=` |
| Movies/series/type | `getVideosByType` | `GET /api/content/videos/type/{contentType}` |
| Category titles | `getVideosByCategory` | `GET /api/content/categories/{categoryId}/videos` |
| Video details | `getVideo` | `GET /api/content/videos/{videoId}` |
| Video category links | `getVideoCategories` | `GET /api/content/videos/{videoId}/categories` |
| Series seasons | `getVideoSeasons` | `GET /api/content/videos/{videoId}/seasons` |
| Season episodes | `getSeasonEpisodes` | `GET /api/content/seasons/{seasonId}/episodes` |
| Video reviews | `getVideoReviews` | `GET /api/content/videos/{videoId}/reviews` |
| Active categories | `getCategories` | `GET /api/content/categories` |
| Active plans | `getPlans` | `GET /api/content/plans` |

## Account and Profiles

| Frontend feature | Service function | Spring Boot endpoint |
|---|---|---|
| Current account | `getCurrentUser` | `GET /api/user/me` |
| Create profile | `createProfile` | `POST /api/user/profiles` |
| List profiles | `getProfiles` | `GET /api/user/profiles` |
| Update profile | `updateProfile` | `PUT /api/user/profiles/{profileId}` |
| Upload profile photo | `uploadProfilePhoto` | `POST /api/user/profiles/{profileId}/photo` |
| Display profile photo | `getProfilePhoto` | `GET /api/user/profiles/{profileId}/photo` |
| Delete profile | `deleteProfile` | `DELETE /api/user/profiles/{profileId}` |

## Subscriptions and Payments

| Frontend feature | Service function | Spring Boot endpoint |
|---|---|---|
| Subscribe | `subscribe` | `POST /api/user/subscriptions` |
| My subscriptions | `getMySubscriptions` | `GET /api/user/subscriptions` |
| Cancel subscription | `cancelSubscription` | `PUT /api/user/subscriptions/{subscriptionId}/cancel` |
| My payments | `getPayments` | `GET /api/user/payments` |

## Watchlist and Activity

| Frontend feature | Service function | Spring Boot endpoint |
|---|---|---|
| Add watchlist item | `addToWatchlist` | `POST /api/user/profiles/{profileId}/watchlist/{videoId}` |
| Get watchlist | `getWatchlist` | `GET /api/user/profiles/{profileId}/watchlist` |
| Remove watchlist item | `removeFromWatchlist` | `DELETE /api/user/profiles/{profileId}/watchlist/{videoId}` |
| Save watch progress | `saveWatchProgress` | `POST /api/user/profiles/{profileId}/history` |
| Continue watching | `getContinueWatching` | `GET /api/user/profiles/{profileId}/continue-watching` |
| Like video | `likeVideo` | `POST /api/user/profiles/{profileId}/likes/{videoId}` |
| Unlike video | `unlikeVideo` | `PUT /api/user/profiles/{profileId}/likes/{videoId}/unlike` |
| Like count | `getLikeCount` | `GET /api/user/videos/{videoId}/likes/count` |
| Save review | `saveReview` | `POST /api/user/profiles/{profileId}/reviews` |
| Save search | `saveSearch` | `POST /api/user/profiles/{profileId}/search-history?query=` |
| Search history | `getSearchHistory` | `GET /api/user/profiles/{profileId}/search-history` |
| Start stream | `startStreamingSession` | `POST /api/user/profiles/{profileId}/streaming-sessions` |
| End stream | `endStreamingSession` | `PUT /api/user/streaming-sessions/{sessionId}/end` |
| Profile streams | `getStreamingSessions` | `GET /api/user/profiles/{profileId}/streaming-sessions` |
| Create share | `shareVideo` | `POST /api/user/profiles/{profileId}/shares` |
| Share history | `getShares` | `GET /api/user/profiles/{profileId}/shares` |
| Notifications | `getNotifications` | `GET /api/user/notifications` |
| Mark notification read | `markNotificationRead` | `PUT /api/user/notifications/{notificationId}/read` |
| Protected media Blob | `loadProtectedMedia` | `GET /api/user/media/{fileName}` |

## Administration

| Frontend feature | Service function | Spring Boot endpoint |
|---|---|---|
| Create category | `createCategory` | `POST /api/admin/categories` |
| Admin categories | `getAdminCategories` | `GET /api/admin/categories` |
| Category status | `updateCategoryStatus` | `PUT /api/admin/categories/{categoryId}/status?status=` |
| Upload media | `uploadFile` | `POST /api/admin/uploads` |
| Create video | `createVideo` | `POST /api/admin/videos` |
| Update video | `updateVideo` | `PUT /api/admin/videos/{videoId}` |
| Remove video | `removeVideo` | `DELETE /api/admin/videos/{videoId}` |
| Admin videos | `getAdminVideos` | `GET /api/admin/videos` |
| Create season | `createSeason` | `POST /api/admin/seasons` |
| Create episode | `createEpisode` | `POST /api/admin/episodes` |
| Create plan | `createPlan` | `POST /api/admin/plans` |
| Plan status | `updatePlanStatus` | `PUT /api/admin/plans/{planId}/status?status=` |
| Review moderation | `updateReviewStatus` | `PUT /api/admin/reviews/{reviewId}/status?status=` |
| Admin users | `getAdminUsers` | `GET /api/admin/users` |
| User status | `updateUserStatus` | `PUT /api/admin/users/{userId}/status?status=` |
| All subscriptions | `getAdminSubscriptions` | `GET /api/admin/subscriptions` |
| All payments | `getAdminPayments` | `GET /api/admin/payments` |
| All streaming sessions | `getAdminStreamingSessions` | `GET /api/admin/streaming-sessions` |
