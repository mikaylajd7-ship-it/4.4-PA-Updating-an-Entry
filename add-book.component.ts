import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from 'src/app/service/crud.service';
import { Book } from 'src/app/service/Book';

@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent implements OnInit {
  bookForm: FormGroup;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private crudService: CrudService
  ) {
    this.bookForm = this.formBuilder.group({
      isbn: ['', [Validators.required]],
      title: ['', [Validators.required]],
      author: ['', [Validators.required]],
      description: ['', [Validators.required]],
      published_year: ['', [Validators.required, Validators.pattern('^[0-9]{4}$')]],
      publisher: ['', [Validators.required]]
    });
  }

  ngOnInit(): void { }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';
    if (this.bookForm.invalid) {
      this.bookForm.markAllAsTouched();
      this.errorMessage = 'Please complete every field. Published year must contain four digits.';
      return;
    }

    this.isSubmitting = true;
    const book: Book = this.bookForm.value;
    this.crudService.AddBook(book).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.successMessage = 'Book added successfully.';
        this.router.navigate(['/books-list'], { queryParams: { added: 'true' } });
      },
      error: (error: Error) => {
        this.isSubmitting = false;
        this.errorMessage = error.message || 'The book could not be saved. Check the API and MongoDB connection.';
      }
    });
  }
}
