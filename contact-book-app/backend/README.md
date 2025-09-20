# Contact Book App - Backend

## Overview
This is the backend for the Contact Book application, which allows users to manage their contacts through a RESTful API. The backend is built using Node.js and Express, and it interacts with a SQLite database to store contact information.

## Features
- Add new contacts
- Fetch contacts with pagination
- Delete contacts

## Technologies Used
- Node.js
- Express
- SQLite
- CORS for handling cross-origin requests
- dotenv for environment variable management

## Getting Started

### Prerequisites
- Node.js installed on your machine
- SQLite (if using SQLite as the database)

### Installation
1. Navigate to the backend directory:
   ```
   cd contact-book-app/backend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
1. Start the server:
   ```
   node src/server.js
   ```
   or, for auto-reload during development:
   ```
   npx nodemon src/server.js
   ```

2. The server will run on `http://localhost:5000`.

### API Endpoints
- **POST /contacts**: Add a new contact
- **GET /contacts?page={page}&limit={limit}**: Fetch contacts with pagination
- **DELETE /contacts/:id**: Delete a contact by ID

## Database
The SQLite database file is located at `contacts.db`. The database will automatically create a table for contacts if it does not exist.

## Environment Variables
You can configure environment variables in the `.env` file for sensitive information such as database connection strings.

## License
This project is open-source and available under the MIT License.