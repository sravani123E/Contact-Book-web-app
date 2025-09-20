# Contact Book App

## Overview
This is a web-based contact book application that allows users to add, view, and delete contacts. The application features a responsive design, making it accessible on both mobile and desktop devices.

## Tech Stack
- **Frontend**: React
- **Backend**: Node.js with Express
- **Database**: SQLite or MongoDB

## Features
- Add new contacts with validation.
- View a list of contacts with pagination.
- Delete contacts from the list.

## Getting Started

### Prerequisites
- Node.js and npm installed on your machine.
- A code editor (e.g., Visual Studio Code).

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd contact-book-app
   ```

2. Navigate to the frontend directory:
   ```
   cd frontend
   ```

3. Install the frontend dependencies:
   ```
   npm install
   ```

4. Navigate to the backend directory:
   ```
   cd ../backend
   ```

5. Install the backend dependencies:
   ```
   npm install
   ```

### Running the Application

1. Start the backend server:
   ```
   cd backend
   node src/server.js
   ```

2. In a new terminal, start the frontend application:
   ```
   cd frontend
   npm start
   ```

3. Open your browser and go to `http://localhost:3000` to view the application.

## API Endpoints
- **POST /contacts**: Add a new contact.
- **GET /contacts**: Fetch all contacts with pagination.
- **DELETE /contacts/:id**: Remove a contact.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License.