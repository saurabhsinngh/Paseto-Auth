# Paseto Authentication (Node.js + MySQL + Sequelize)

## Folder Structure

```text
.
|-- .env.example
|-- .sequelizerc
|-- package.json
|-- scripts
|   `-- generatePasetoKeys.js
`-- src
    |-- app.js
    |-- server.js
    |-- config
    |   |-- database.js
    |   |-- env.js
    |   |-- paseto.js
    |   `-- sequelize-cli.js
    |-- controllers
    |   `-- auth.controller.js
    |-- middlewares
    |   `-- error.middleware.js
    |-- migrations
    |   `-- 20260426000100-create-users.js
    |-- models
    |   |-- index.js
    |   `-- user.model.js
    |-- repositories
    |   `-- user.repository.js
    |-- routes
    |   |-- auth.routes.js
    |   `-- index.js
    |-- services
    |   `-- auth.service.js
    `-- utils
        |-- apiResponse.js
        |-- appError.js
        |-- asyncHandler.js
        `-- validators
            `-- auth.validator.js
```

## Setup

1. Install packages

```bash
npm install
```

2. Create environment file

```bash
cp .env.example .env
```

3. (Optional but recommended) Generate persistent PASETO local key

```bash
npm run paseto:keys
```

Copy generated values into `.env`:

```env
PASETO_LOCAL_KEY=...
```

4. Run migration to create `users` table

```bash
npm run db:migrate
```

5. Start application

```bash
npm run dev
```

## API Routes

Base URL: `http://localhost:4000/api/v1`

1. `POST /auth/signup`
2. `POST /auth/signin`
3. `GET /health`

## Request and Response Format

### 1) Signup

`POST /api/v1/auth/signup`

Request body:

```json
{
  "firstName": "Saurabh",
  "lastName": "Sharma",
  "email": "saurabh@example.com",
  "mobile": "+919876543210",
  "password": "Strong@123"
}
```

Success response:

```json
{
  "success": true,
  "message": "Signup successful.",
  "data": {
    "id": "uuid",
    "firstName": "Saurabh",
    "lastName": "Sharma",
    "email": "saurabh@example.com",
    "mobile": "+919876543210"
  }
}
```

`accessToken` will be a `v3.local` token (encrypted payload).

### 2) Signin (Email or Mobile)

`POST /api/v1/auth/signin`

Request body (email):

```json
{
  "emailOrMobile": "saurabh@example.com",
  "password": "Strong@123"
}
```

Request body (mobile):

```json
{
  "emailOrMobile": "+919876543210",
  "password": "Strong@123"
}
```

Success response:

```json
{
  "success": true,
  "message": "Signin successful.",
  "data": {
    "accessToken": "<PASETO_TOKEN>",
    "tokenType": "Bearer",
    "expiresAt": "2026-04-26T18:30:00.000Z",
    "user": {
      "id": "uuid",
      "firstName": "Saurabh",
      "lastName": "Sharma",
      "email": "saurabh@example.com",
      "mobile": "+919876543210"
    }
  }
}
```

### Error response format

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "firstName is required."
  ]
}
```
