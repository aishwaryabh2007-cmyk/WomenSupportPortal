# Women Support and Awareness Portal

## Project Description

The Women Support and Awareness Portal is a MERN Stack web application that provides information about women's rights, government schemes, helplines and support organizations.

The portal allows visitors to explore and search for useful resources. An administrator can securely log in and manage the resource information.

## Live Application

https://women-support-portal.vercel.app/

## GitHub Repository

https://github.com/aishwaryabh2007-cmyk/WomenSupportPortal

## Features

### Visitor Features
- View the home page and portal introduction.
- Browse women's support resources.
- Search resources by title.
- Filter resources by category.
- View complete resource details.

### Admin Features
- Secure admin login and logout.
- Protected admin dashboard.
- View all available resources.
- Add new resources.
- Edit existing resources.
- Delete resources.
- View resource counts by category.

## Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript
- React Router
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token (JWT)

**Tools and Deployment**
- Visual Studio Code
- Postman
- MongoDB Atlas
- GitHub
- Render
- Vercel

## Project Structure

```text
WomenSupportPortal/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/aishwaryabh2007-cmyk/WomenSupportPortal.git
cd WomenSupportPortal
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder with these environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Environment Variables

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used for JWT authentication |
| VITE_API_URL | Backend API base URL used by the frontend |

For deployment, the frontend API URL points to the deployed backend.

**Never upload `.env` files or expose secret values.**

## API Endpoints

Base URL: `/api`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/admin/login` | Admin login |
| GET | `/resources` | Get all resources |
| GET | `/resources/:id` | Get a resource by ID |
| POST | `/resources` | Add a resource |
| PUT | `/resources/:id` | Update a resource |
| DELETE | `/resources/:id` | Delete a resource |

Resource creation, updating and deletion require admin authentication.

## Resource Categories

- Rights
- Scheme
- Helpline
- Organization

The application contains at least eight sample resources across the four categories.

## Test Admin Login

The admin login is available at:

`https://women-support-portal.vercel.app/admin/login`

Test admin credentials: **Provided separately to the evaluator for security.**

## AI Tools and Responsible Practices

AI tools were used to assist with development, debugging and documentation.

### Sample Prompts

**1. Backend Development**

Prompt: "Help me build Express REST API routes for adding, viewing, updating and deleting women support resources using MongoDB and Mongoose."

Correction: Reviewed the generated routes and aligned the API paths and resource fields with the project requirements.

**2. Frontend Development**

Prompt: "Help me connect my React frontend to the Express backend using Fetch API, async/await, useState and useEffect."

Correction: Checked the API responses and corrected the frontend state updates to display the resources properly.

**3. Debugging and Deployment**

Prompt: "Help me debug the MongoDB Atlas connection issue when deploying my Node.js backend on Render."

Correction: Checked the MongoDB Atlas network access settings and verified the database connection through Render logs.

AI-generated suggestions were reviewed and tested before implementation.

## Security

- Admin passwords are hashed using bcrypt.
- JWT is used for admin authentication.
- Admin operations are protected.
- Environment variables are used for sensitive configuration.
- Environment files and dependency folders are excluded from GitHub.

## Author

Developed as an individual MERN Stack capstone project.

**Project:** Women Support and Awareness Portal
