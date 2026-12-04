import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CrudService } from './../../service/crud.service';
import { Book } from './../../service/Book';

@Component({
  selector: 'app-books-list',
  templateUrl: './books-list.component.html',
  styleUrls: ['./books-list.component.css']
})
export class BooksListComponent implements OnInit {
  Books: Book[] = [];
  isLoading = true;
  errorMessage = '';
  successMessage = '';
  showAddedMessage = false;
  showUpdatedMessage = false;
  deletingBookId = '';

  constructor(private crudService: CrudService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.showAddedMessage = this.route.snapshot.queryParamMap.get('added') === 'true';
    this.showUpdatedMessage = this.route.snapshot.queryParamMap.get('updated') === 'true';
    this.loadBooks();
  }

  loadBooks(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.crudService.GetBooks().subscribe({
      next: (res: Book[]) => {
        this.Books = res;
        this.isLoading = false;
      },
      error: (error: Error) => {
        this.errorMessage = error.message || 'Unable to load books.';
        this.isLoading = false;
      }
    });
  }

  onDelete(id: string | undefined): void {
    if (!id) {
      this.errorMessage = 'This book does not have a valid record ID.';
      return;
    }

    const selectedBook = this.Books.find(book => book._id === id);
    const title = selectedBook?.title || 'this book';
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    this.deletingBookId = id;

    this.crudService.DeleteBook(id).subscribe({
      next: () => {
        this.deletingBookId = '';
        this.successMessage = `"${title}" was deleted successfully.`;
        // Refresh the list from MongoDB so the deleted record is no longer shown.
        this.loadBooks();
      },
      error: (error: Error) => {
        this.deletingBookId = '';
        this.errorMessage = error.message || 'The book could not be deleted.';
      }
    });
  }
}
