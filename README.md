# Car Management API

A RESTful API built with Node.js, Express, TypeScript and MongoDB for managing car records and user accounts.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Create a car
- Retrieve all cars
- Retrieve a single car
- Update car details
- Delete a car
- Protected car routes
- MongoDB database integration

## Technologies Used

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JSON Web Token
- bcrypt

## Installation

1. Clone this repository.
2. Install dependencies:

   npm install

3. Create a `.env` file using `.env.example` as a guide.
4. Add your MongoDB connection string and JWT secret.

## Environment Variables

PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret

## Running the Project

Development:

npm run dev

Build:

npm run build

Start:

npm start

## API Routes

### User Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | /users/register | Register a new user |
| POST | /users/login | Login user |

### Car Routes

All car routes require a valid JWT token.

| Method | Endpoint | Description |
|---|---|---|
| POST | /cars | Create a car |
| GET | /cars | Get all cars |
| GET | /cars/:id | Get one car |
| PUT | /cars/:id | Update a car |
| DELETE | /cars/:id | Delete a car |

## Authentication

For protected car routes, include your token in the request headers:

Authorization: Bearer YOUR_TOKEN

## Testing

The `test` folder contains HTML pages for manually testing the API endpoints.

## Author

Car Management API Project