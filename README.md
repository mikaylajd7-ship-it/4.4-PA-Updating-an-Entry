# MEAN CRUD Booklist: Create, Read, Update, and Delete

Student: Mikayla Dickerson

This project extends the ECPI MEAN CRUD Booklist application with the Update operation. It uses Angular for the frontend, Node.js and Express for the REST API, Mongoose for database access, and MongoDB for persistent book records.

## Features
- Create: `POST /api/add-book` adds a new book.
- Read: `GET /api` returns all books; `GET /api/book/:id` retrieves one book for editing.
- Update: `PUT /api/update-book/:id` updates ISBN, Title, Author, Description, Published Year, and Publisher.
- Delete: `DELETE /api/delete-book/:id` removes a selected book.
- The Books List page provides Edit and Delete actions for each row.
- The Edit Book page loads the existing values into a reactive form.
- Required fields and a four-digit Published Year are validated.
- Successful updates return the user to the Books List with a confirmation message.

## Requirements
- Node.js and npm
- Angular CLI 16 compatible with this project
- MongoDB Community Server and MongoDB Compass
- Visual Studio Code

## Database setup
1. Start the local MongoDB service.
2. Open MongoDB Compass and connect to `mongodb://127.0.0.1:27017`.
3. Use database `mean-booklist` and collection `books`.
4. Import the supplied `books.json` file if you need starter records.

## Install and run
From the repository root:
```bash
npm install
cd node-rest-api
npm install
cd ..
npm start
```
Open `http://localhost:4200/`. The Express API listens on port `8000`.

## Update test
1. Open the Books List page and select Edit beside a book.
2. Confirm that the existing ISBN, Title, Author, Description, Published Year, and Publisher are loaded.
3. Change one or more values and select Save Changes.
4. Confirm that the Books List shows the updated values.
5. Refresh the page and confirm the changes remain stored in MongoDB.
6. Try leaving a required field blank or entering a Published Year that is not four digits. The form should prevent submission.

## Screenshots
The `screenshots/` directory contains illustrative evidence images for the book list, pre-populated edit form, and updated book list. These are mockups, not live captures from a running application. Replace them with actual screenshots after running and testing the app in VCASTLE or on your computer if your instructor requires live screenshots.

## GitHub submission
Suggested repository name: `CRUD-Update-Booklist`. Create a GitHub repository and select the Node `.gitignore`, push this project, and add your instructor under Settings > Collaborators. This package prepares the source files locally but does not create the remote repository, push commits, or send the collaborator invitation.
