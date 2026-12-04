import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CrudService } from './../../service/crud.service';
import { Book } from './../../service/Book';

@Component({
  selector: 'app-edit-book',
  templateUrl: './edit-book.component.html',
  styleUrls: ['./edit-book.component.css']
})
export class EditBookComponent implements OnInit {
  bookForm: FormGroup;
  bookId = '';
  isLoading = true;
  isSaving = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private crudService: CrudService
  ) {
    this.bookForm = this.formBuilder.group({
      isbn: ['', Validators.required],
      title: ['', Validators.required],
      author: ['', Validators.required],
      description: ['', Validators.required],
      published_year: ['', [Validators.required, Validators.pattern('^[0-9]{4}$')]],
      publisher: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id') || '';
    if (!this.bookId) {
      this.errorMessage = 'A book record ID was not provided.';
      this.isLoading = false;
      return;
    }

    this.crudService.GetBook(this.bookId).subscribe({
      next: (book: Book) => {
        this.bookForm.patchValue({
          isbn: book.isbn,
          title: book.title,
          author: book.author,
          description: book.description,
          published_year: book.published_year,
          publisher: book.publisher
        });
        this.isLoading = false;
      },
      error: (error: Error) => {
        this.errorMessage = error.message || 'Unable to load this book.';
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    this.errorMessage = '';
    if (this.bookForm.invalid) {
      this.bookForm.markAllAsTouched();
      this.errorMessage = 'Please complete all fields. Published Year must contain four digits.';
      return;
    }

    this.isSaving = true;
    const updatedBook: Book = this.bookForm.getRawValue();
    this.crudService.UpdateBook(this.bookId, updatedBook).subscribe({
      next: () => {
        this.isSaving = false;
        this.router.navigate(['/books-list'], { queryParams: { updated: 'true' } });
      },
      error: (error: Error) => {
        this.isSaving = false;
        this.errorMessage = error.message || 'The book could not be updated.';
      }
    });
  }
}
