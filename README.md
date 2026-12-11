# LocalBuka – Nigerian Restaurant Discovery Platform

LocalBuka is a mobile-friendly restaurant discovery platform that helps users find Nigerian restaurants through search, filters, sorting, and restaurant reviews.

Users can create accounts, explore restaurants, view restaurant details, and submit reviews after authentication.

## Features

### Restaurant Discovery
- Search restaurants by name, cuisine, and description.
- Filter by multiple cuisines.
- Filter by price tier and minimum rating.
- Filter by dietary options (Vegetarian and Halal).
- Filter restaurants that are currently open.
- Sort by rating, delivery time, and price.
- Paginated restaurant listings.
- Restaurant detail pages with reviews.

### Authentication and Reviews
- User registration and login.
- Password hashing with bcrypt.
- JWT-based authentication.
- Protected restaurant and review functionality.
- Authenticated users can submit ratings and comments.
- Backend and frontend validation for reviews.

### User Experience
- Mobile-friendly React interface.
- Debounced restaurant search.
- Infinite scrolling with virtualized restaurant lists.
- Active filter chips and clear-all functionality.
- Loading, empty, error, and retry states.

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- TanStack Virtual
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs

**Testing**
- Jest
- Supertest
- Vitest
- React Testing Library
- Testing Library Jest DOM

## Project Structure

```text
local-buka/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── seed/
│   │   └── server.js
│   ├── tests/
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── test/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Node.js and npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/fidjumbo/local-buka.git
cd local-buka
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## API Documentation

Base URL:

`http://localhost:5000/api`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register a user |
| POST | `/auth/login` | Log in a user |

Example signup request:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

Example login request:

```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

### Restaurants

| Method | Endpoint | Description |
|---|---|---|
| GET | `/restaurants` | Retrieve restaurants |
| GET | `/restaurants/:id` | Retrieve restaurant details |

Example search:

```http
GET /api/restaurants?search=jollof
```

Example combined filters:

```http
GET /api/restaurants?cuisine=Nigerian,Seafood&priceTier=2&minRating=4&sortBy=rating&page=1&limit=10
```

Supported query parameters:

| Parameter | Description |
|---|---|
| `search` | Search restaurant name, cuisine, or description |
| `cuisine` | One or multiple comma-separated cuisines |
| `priceTier` | Price tier from 1 to 4 |
| `minRating` | Minimum restaurant rating |
| `dietaryOption` | Vegetarian or Halal |
| `openNow` | Filter currently open restaurants |
| `sortBy` | rating, deliveryTime, or price |
| `page` | Page number |
| `limit` | Number of results per page, maximum 50 |

### Reviews

| Method | Endpoint | Description |
|---|---|---|
| POST | `/reviews/:restaurantId` | Submit a restaurant review |

Review requests require a valid JWT:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Example request:

```json
{
  "rating": 5,
  "comment": "Excellent food and great service!"
}
```

### Health Check

```http
GET /api/health
```

## Testing

### Backend tests

From the backend directory:

```bash
npm test
```

The backend test suite covers restaurant listing, search and filtering, invalid query parameters, review validation, and authentication permissions.

### Frontend tests

From the frontend directory:

```bash
npm test -- --run
```

### Production build

From the frontend directory:

```bash
npm run build
```

## Architecture and Technical Decisions

### Frontend Framework

React with Vite was selected for the web implementation. React Native was preferred in the assessment, but the web implementation provides a mobile-friendly, responsive interface without requiring a mobile emulator.

### Backend Architecture

The backend follows a modular structure that separates routes, controllers, services, middleware, models, and database configuration. This separation makes the application easier to maintain, test, and extend.

### Database

MongoDB was selected for its flexible document structure, which fits restaurant information, user accounts, and reviews.

### Pagination

Page-based pagination was implemented using page and limit parameters. This approach is straightforward for the current dataset and supports incremental loading in the frontend.

### Performance

Debounced search reduces unnecessary API requests. TanStack Virtual renders only the visible restaurant items, helping the interface remain responsive as the list grows.

## Security Considerations

- Passwords are hashed using bcryptjs.
- JWT authentication protects review submission.
- Review ownership is determined from the authenticated user's token rather than client-provided user information.
- Backend validation checks review ratings, comments, and restaurant identifiers.
- Environment variables keep database credentials and JWT secrets outside the source code.

## Future Improvements

- Deployment of the frontend and backend.
- Cursor-based pagination for larger datasets.
- More comprehensive automated tests.
- Rate limiting and additional API security controls.
- Improved offline support and caching.
- Location-based restaurant discovery.

## Assessment Implementation Note

This project was implemented as a responsive React web application rather than React Native. The interface is designed for mobile screens and supports responsive restaurant discovery.

The restaurant listing uses page-based pagination rather than cursor-based pagination. This is a deliberate implementation choice for the current assessment dataset.

