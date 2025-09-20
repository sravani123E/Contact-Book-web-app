# Contact Book App

## Overview
The Contact Book App is a web-based application that allows users to manage their contacts. Users can add, view, and delete contacts, with a responsive design that works on both mobile and desktop devices. The application features a backend built with Node.js and Express, and a frontend developed using React.

## Features
- Add new contacts with validation.
- View a list of contacts with pagination.
- Delete contacts from the list.
- Responsive UI for mobile and desktop.

## Tech Stack
- **Frontend**: React
- **Backend**: Node.js with Express
- **Database**: SQLite or MongoDB

## Project Structure
```
contact-book-app
├── backend
│   ├── src
│   │   ├── db
│   │   │   └── index.js
│   │   ├── routes
│   │   │   └── contacts.js
│   │   ├── controllers
│   │   │   └── contactsController.js
│   │   └── server.js
│   ├── contacts.db
│   ├── package.json
│   ├── .env
│   └── README.md
├── frontend
│   ├── src
│   │   ├── components
│   │   │   ├── ContactForm.jsx
│   │   │   ├── ContactList.jsx
│   │   │   └── Pagination.jsx
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public
│   │   └── index.html
│   ├── package.json
│   └── README.md
└── README.md
```

## Getting Started

### Backend Setup
1. Navigate to the `backend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Create the database and tables by running the server:
   ```
   node src/server.js
   ```
4. The backend will be running on `http://localhost:5000`.

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the frontend application:
   ```
   npm start
   ```
4. The frontend will be accessible at `http://localhost:3000`.

## API Endpoints
- **POST /contacts**: Add a new contact.
- **GET /contacts**: Fetch contacts with pagination.
- **DELETE /contacts/:id**: Delete a contact by ID.

## License
This project is licensed under the MIT License.