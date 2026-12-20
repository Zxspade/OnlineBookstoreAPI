# Suggested voice-over script for assignment demonstration

**Introduction:** Assalam-o-Alaikum. This is my CS 224 Assignment 02, Online Bookstore Management API. I developed this RESTful API using Node.js, Express and MongoDB.

**Task 1 – Environment setup:** I created the Node.js project and installed Express, Mongoose, dotenv and nodemon. The `.env` file stores the MongoDB connection string and port so credentials are not written directly in source code. The server connects to MongoDB before it starts listening for requests.

**Task 2 – MongoDB schema:** In `models/Book.js`, I created a Mongoose schema. It contains title, author, genre, price, publishedDate and inStock. Title, author and price are required. The inStock field defaults to true.

**Task 3 – API routes:** In `routes/books.js`, I implemented GET to retrieve all books, GET by ID to retrieve one book, POST to create a book, PUT to update a book, and DELETE to remove a book. The API accepts and returns JSON. I used status 201 for creation, 200 for successful operations, 400 for invalid input and 404 when a book is not found.

**Task 4 – Middleware and errors:** The request logging middleware prints the request method, endpoint and timestamp in the terminal. The global error handler returns JSON error messages for validation, invalid IDs and unexpected errors. Unknown routes also return a JSON 404 response.

**Task 5 – Search and pagination:** The GET all-books endpoint supports author and genre filters. It also supports page and limit parameters, so the client can retrieve a smaller page of results rather than the entire collection.

**Postman demonstration:** I will demonstrate creating a book, retrieving all books, retrieving one book by ID, updating it, deleting it, searching by author and genre, and using pagination. I will show the response status and JSON body for each request.

**Conclusion:** The Online Bookstore Management API meets the required CRUD, schema, middleware, error-handling, search and pagination requirements. Thank you.
