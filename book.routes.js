const express = require('express');
const mongoose = require('mongoose');
const bookRoute = express.Router();
const Book = require('../model/Book');

// Read all books.
bookRoute.route('/').get(async (req, res) => {
  try {
    const books = await Book.find().sort({ updated_date: -1 });
    res.status(200).json(books);
  } catch (error) {
    console.error(`Could not get books: ${error}`);
    res.status(500).json({ message: 'Could not retrieve books.' });
  }
});

// Create a new book.
bookRoute.route('/add-book').post(async (req, res) => {
  try {
    const { isbn, title, author, description, published_year, publisher } = req.body;
    if (![isbn, title, author, description, published_year, publisher].every(value =>
      typeof value === 'string' && value.trim().length > 0)) {
      return res.status(400).json({ message: 'All book fields are required.' });
    }
    if (!/^\d{4}$/.test(published_year.trim())) {
      return res.status(400).json({ message: 'Published year must be four digits.' });
    }
    const newBook = await Book.create({
      isbn: isbn.trim(), title: title.trim(), author: author.trim(),
      description: description.trim(), published_year: published_year.trim(),
      publisher: publisher.trim()
    });
    console.log('Book added successfully.');
    return res.status(201).json(newBook);
  } catch (error) {
    console.error(`Could not save book: ${error}`);
    return res.status(500).json({ message: 'Could not save the book.' });
  }
});


// Read one book by its MongoDB document ID for the edit form.
bookRoute.route('/book/:id').get(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'The supplied book ID is not valid.' });
  }
  try {
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ message: 'Book not found.' });
    return res.status(200).json(book);
  } catch (error) {
    console.error(`Could not get book: ${error}`);
    return res.status(500).json({ message: 'Could not retrieve the book.' });
  }
});

// Update all six editable book fields.
bookRoute.route('/update-book/:id').put(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'The supplied book ID is not valid.' });
  }

  const fields = ['isbn', 'title', 'author', 'description', 'published_year', 'publisher'];
  const values = fields.map(field => req.body[field]);
  if (!values.every(value => typeof value === 'string' && value.trim().length > 0)) {
    return res.status(400).json({ message: 'All six book fields are required.' });
  }
  if (!/^\\d{4}$/.test(req.body.published_year.trim())) {
    return res.status(400).json({ message: 'Published Year must contain four digits.' });
  }

  const updates = {};
  fields.forEach(field => updates[field] = req.body[field].trim());
  updates.updated_date = new Date();

  try {
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );
    if (!updatedBook) return res.status(404).json({ message: 'Book not found.' });
    console.log(`Book updated successfully: ${id}`);
    return res.status(200).json(updatedBook);
  } catch (error) {
    console.error(`Could not update book: ${error}`);
    return res.status(500).json({ message: 'Could not update the book.' });
  }
});

// Delete a book by its MongoDB document ID.
bookRoute.route('/delete-book/:id').delete(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'The supplied book ID is not valid.' });
  }

  try {
    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) {
      return res.status(404).json({ message: 'Book not found. It may have already been deleted.' });
    }

    console.log(`Book deleted successfully: ${id}`);
    return res.status(200).json({
      message: 'Book deleted successfully.',
      deletedBookId: id
    });
  } catch (error) {
    console.error(`Could not delete book: ${error}`);
    return res.status(500).json({ message: 'Could not delete the book.' });
  }
});

module.exports = bookRoute;
