# Laravel + React App

A full-stack web application built with Laravel on the backend and React on the frontend. This project includes user authentication, user management, search functionality, and protected routes for logged-in users.

## Tech Stack

- Frontend: React.js
- Backend: Laravel
- API Communication: Axios
- Styling: CSS

## Key Features

- User registration and login
- Protected routes for authenticated users
- User management with CRUD operations
- Search and filter users
- Clean dashboard interface for the frontend
- Export Csv File (User Details) for admin only.

## Project Structure

- `laravel-api/` – Laravel backend API
- `react-app/` – React frontend application

++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

## Advanced Features To Add

These are the remaining advanced features that build on what is already done.

### 1. Strong Validation And Error Handling

- Add Laravel Form Request classes for login, register, add user, edit user, and image upload
- Return consistent validation errors from the API
- Show field-level errors in React forms
- Learning focus: Laravel validation, API error responses, React controlled forms

### 2. Complete Role-Based Authorization

- Move beyond the current admin check endpoint
- Add Laravel policies or middleware for admin-only actions like delete user, CSV export, and user management
- Prevent unauthorized users from calling protected API actions directly
- Learning focus: Laravel policies, middleware, authorization gates, secure frontend UX

### 3. Server-Side Pagination, Sorting, And Filtering

- Move user search and filtering from React state to Laravel query parameters
- Add API support for `?search=`, `?role=`, `?sort=`, `?direction=`, and `?page=`
- Add pagination controls and sortable table headers in React
- Learning focus: Eloquent query building, paginated API responses, React table state

### 4. Full User Profile Page

- Add a dedicated profile page for the logged-in user
- Let users update name, email, password, and profile image from one screen
- Add current password confirmation before password changes
- Learning focus: authenticated user APIs, secure password updates, multipart forms

### 5. CSV Import With Preview

- Let admins upload a CSV file to bulk-create users
- Show a preview table before saving records
- Validate each row and display row-level errors
- Learning focus: file parsing, bulk inserts, import validation, admin workflows

### 6. Advanced Dashboard Analytics

- Replace basic client-side stats with Laravel dashboard API endpoints
- Add cards for total users, admins, recent users, and monthly registrations
- Add React charts for user growth and role distribution
- Learning focus: aggregate queries, response shaping, chart integration

### 7. Activity Logs

- Track actions like login, logout, create user, update user, delete user, CSV export, and image upload
- Show an admin-only activity log page
- Add filters by user, action, and date range
- Learning focus: model events, audit trails, admin reporting screens

### 8. Notifications

- Store database notifications for important events
- Add unread notification count and dropdown in React
- Mark notifications as read from the frontend
- Learning focus: Laravel notifications, database notifications, React unread state

### 9. Password Reset Flow

- Add forgot password and reset password pages
- Send reset links from Laravel
- Handle reset tokens and password updates from React
- Learning focus: Laravel password broker, email setup, public API flows

### 10. Email Verification

- Require users to verify their email before accessing protected pages
- Add resend verification email functionality
- Show verification status in React
- Learning focus: Laravel email verification, guarded routes, auth state handling

### 11. Real-Time Updates

- Broadcast user-created, user-updated, and user-deleted events
- Update the React user table without refreshing
- Use Laravel broadcasting with Echo, Reverb, Pusher, or another WebSocket service
- Learning focus: Laravel events, broadcasting, WebSockets, real-time React state

### 12. API Resource Classes

- Return user data using Laravel API Resources instead of raw Eloquent models
- Keep list, detail, create, and update responses consistent
- Avoid exposing unnecessary database fields to React
- Learning focus: clean API contracts, response transformation, frontend-friendly JSON

### 13. Token Expiry And Auto Logout

- Detect expired or invalid tokens in the Axios interceptor
- Clear local storage and redirect users to login
- Show a session-expired message
- Learning focus: Axios interceptors, auth lifecycle, frontend route control

### 14. Testing

- Add Laravel feature tests for auth, users, roles, CSV export, and image uploads
- Add React tests for protected routes, forms, and user table behavior
- Document test commands in this README
- Learning focus: PHPUnit, Laravel feature tests, React Testing Library

### 15. Deployment Setup

- Add environment-based API URLs for local and production builds
- Configure CORS for production domains
- Document Laravel and React deployment steps
- Learning focus: `.env` files, CORS, build commands, full-stack hosting

+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

## Getting Started

1. Start the Laravel backend
   - Navigate to `laravel-api/`
   - Run `php artisan serve`

2. Start the React frontend
   - Navigate to `react-app/`
   - Run `npm install`
   - Run `npm run dev`

3. Open the app in your browser and use the login or signup flow.

## Notes

- Users must be logged in to access protected pages.
- The backend and frontend are separated for a clean full-stack setup.