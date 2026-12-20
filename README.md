# Online Bookstore Management API

**Course:** CS 224  
**Instructor:** Mr. Mohammad  
**Assignment:** Assignment No. 02

A RESTful backend API for managing an online bookstore, built with Node.js, Express and MongoDB/Mongoose.

## Requirements
- Node.js (LTS) and npm
- MongoDB Atlas account or a local MongoDB server
- Postman (for API testing)

## Setup
1. Extract the project ZIP and open this folder in VS Code.
2. Open a terminal in this folder and run:
   ```bash
   npm install
   ```
3. Open `.env` and replace the placeholder `MONGODB_URI` with your own MongoDB connection string. Never publish the real `.env` file.
4. Start the development server:
   ```bash
   npm run dev
   ```
   Or run `npm start`.
5. Open `http://localhost:5000/`. A JSON health message should appear.

## MongoDB Atlas setup
1. Create a free cluster in MongoDB Atlas.
2. Create a database user and password.
3. In Network Access, allow your current IP address.
4. Select Connect > Drivers and copy the Node.js connection string.
5. Replace the username, password and cluster details in `.env`. URL-encode special characters in the password if needed.
6. The database name in the provided example is `online_bookstore`.

## API endpoints
Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get one book by ID |
| POST | `/api/books` | Add a book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

### Search and pagination
- `GET /api/books?author=Ali`
- `GET /api/books?genre=Technology`
- `GET /api/books?author=Ali&genre=Technology`
- `GET /api/books?page=1&limit=5`
- Filters can be combined: `/api/books?author=Ali&genre=Technology&page=1&limit=5`

Search is case-insensitive and matches partial author/genre text. Page defaults to 1 and limit defaults to 10; maximum limit is 100.

### Example JSON body for POST and PUT
```json
{
  "title": "Data Science Fundamentals",
  "author": "Ayesha Khan",
  "genre": "Education",
  "price": 2200,
  "publishedDate": "2024-05-15",
  "inStock": true
}
```
For PUT, send the complete required fields (`title`, `author`, `price`) plus any optional fields you want to set.

## HTTP status codes
- `200`: successful read, update or delete
- `201`: book created
- `400`: invalid input or ID
- `404`: book or route not found
- `500`: unexpected server error

## Postman
Import `docs/Online-Bookstore-API.postman_collection.json` into Postman. Set `baseUrl` to `http://localhost:5000`. Run the requests in order: create a book, get all books, get by ID, update, then delete. The collection automatically stores the ID from the create response for subsequent requests.

## Deployment
Deployment is not performed by this project package because it requires your own hosting account and MongoDB credentials. For deployment, configure `MONGODB_URI` and `PORT` as environment variables in your hosting provider, push the project to GitHub (excluding `.env` and `node_modules`), and deploy the Node.js service. Add the resulting live API URL to your classroom private comment.

## Security note
The included `.env` contains placeholders only. Replace them locally. Do not commit `.env` or share your real database credentials. `.env.example` is safe to share.
