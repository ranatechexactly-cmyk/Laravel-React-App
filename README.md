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

## Project Structure

- `laravel-api/` – Laravel backend API
- `react-app/` – React frontend application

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