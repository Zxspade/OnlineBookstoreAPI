# Postman API Testing Guide

Import `Online-Bookstore-API.postman_collection.json` into Postman. Keep the collection variable `baseUrl` as `http://localhost:5000` for local testing.

## Test sequence
1. **POST Add a book:** Send the included sample JSON. Expected status: `201 Created`. The collection saves the returned `_id` as `bookId`.
2. **GET all books:** Expected status: `200 OK`; response includes `data` and pagination metadata.
3. **GET one book:** Expected status: `200 OK`; uses the saved `bookId`.
4. **PUT update book:** Expected status: `200 OK`; updates the book using the saved ID. Required fields are title, author and price.
5. **DELETE book:** Expected status: `200 OK`; removes the book.
6. **Search:** Expected status: `200 OK`; query parameters filter by author and genre.
7. **Pagination:** Expected status: `200 OK`; returns page 1 with up to 5 records.

## Extra validation checks to demonstrate
- POST with a missing title, author or price: expected `400 Bad Request`.
- GET with a valid but nonexistent MongoDB ID: expected `404 Not Found`.
- GET with an invalid ID format: expected `400 Bad Request`.
- Request an unknown URL such as `/wrong-route`: expected `404 Not Found`.

Take screenshots of the Postman request method, URL, response status and response body for the PDF report.
