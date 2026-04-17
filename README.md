# AI Learning Roadmap Generator

Full-stack web application for generating simple AI-style learning roadmaps.

## Stack

- Backend: Laravel API with Sanctum token authentication
- Frontend: React with `react-scripts` (Create React App structure)
- Database: MySQL

## Project Structure

```text
/backend   Laravel API
/frontend  React app
```

## Backend Setup

1. Open a terminal in `backend`.
2. Install PHP dependencies:

   ```bash
   composer install
   ```

3. Copy the environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

4. Update `.env` with your MySQL credentials.
5. Generate the app key:

   ```bash
   php artisan key:generate
   ```

6. Run migrations and seed demo users:

   ```bash
   php artisan migrate --seed
   ```

7. Start the API server:

   ```bash
   php artisan serve
   ```

The backend will run at `http://localhost:8000`.

## Frontend Setup

1. Open a second terminal in `frontend`.
2. Copy the environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Install JavaScript dependencies:

   ```bash
   npm install
   ```

4. Start the React app:

   ```bash
   npm start
   ```

The frontend will run at `http://localhost:3000`.

## Demo Accounts

If you run `php artisan migrate --seed`, these accounts are created:

- Admin: `admin@example.com` / `password`
- User: `test@example.com` / `password`

You can also register a new user from the frontend.

## API Endpoints

- `POST /api/register`
- `POST /api/login`
- `POST /api/logout`
- `GET /api/user`
- `GET /api/roadmaps`
- `POST /api/roadmaps`
- `GET /api/roadmaps/{id}`
- `PATCH /api/roadmaps/{roadmap}/steps/{step}`

## Functional Flow

1. Register or log in.
2. Create a roadmap by entering a topic.
3. The backend generates static learning steps for that topic.
4. Open the roadmap and mark steps as completed.

## Notes

- The API uses Laravel Sanctum bearer tokens stored in browser `localStorage`.
- Roadmaps are protected so only their owner can access or update them.
- CORS is configured for `http://localhost:3000` and `http://127.0.0.1:3000`.
- This workspace runs PHP 8.2, so the generated backend uses Laravel 12, which is the latest Laravel version compatible with this machine. Laravel 13 requires PHP 8.3+.
