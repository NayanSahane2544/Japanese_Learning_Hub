
# Minna no Nihongo Study Hub

A Japanese language learning web application designed
for Minna no Nihongo learners and JLPT N5/N4 students.

## Features

- User registration and login
- JWT-based authentication
- Japanese learning content
- N5 and N4 study sections
- Save study progress
- Mark lessons as completed
- View saved progress
- Responsive account dropdown
- MongoDB database integration

## Technology Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication
- bcrypt

### Database
- MongoDB

## Application Architecture

The application follows a three-tier architecture:

1. Presentation Tier – Frontend
2. Application Tier – Node.js and Express API
3. Data Tier – MongoDB

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Install backend dependencies:

```bash
cd backend
npm install
```

Configure your environment variables in a `.env` file.

Start the backend:

```bash
npm start
```

Run the frontend using your preferred local web server.

## Security

- Environment variables are excluded from Git.
- Passwords are hashed before storage.
- Authentication uses JWT tokens.

## Author

Nayan Sahane
<!-- CI/CD webhook test -->
