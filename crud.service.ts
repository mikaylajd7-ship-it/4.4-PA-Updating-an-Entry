import { Injectable } from '@angular/core';
import { Book } from './Book';
import { catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class CrudService {
  REST_API: string = 'http://localhost:8000/api';
  httpHeaders = new HttpHeaders().set('Content-Type', 'application/json');

  constructor(private httpClient: HttpClient) { }

  // Read all book records from MongoDB through the Express API.
  GetBooks(): Observable<Book[]> {
    return this.httpClient.get<Book[]>(this.REST_API)
      .pipe(catchError(this.handleError));
  }

  // Create a new book record through the Express API.
  AddBook(data: Book): Observable<any> {
    const API_URL = `${this.REST_API}/add-book`;
    return this.httpClient.post(API_URL, data, { headers: this.httpHeaders })
      .pipe(catchError(this.handleError));
  }

  // Read one book so its current values can populate the edit form.
  GetBook(id: string): Observable<Book> {
    const API_URL = `${this.REST_API}/book/${encodeURIComponent(id)}`;
    return this.httpClient.get<Book>(API_URL)
      .pipe(catchError(this.handleError));
  }

  // Update all editable fields on an existing book record.
  UpdateBook(id: string, data: Book): Observable<any> {
    const API_URL = `${this.REST_API}/update-book/${encodeURIComponent(id)}`;
    return this.httpClient.put(API_URL, data, { headers: this.httpHeaders })
      .pipe(catchError(this.handleError));
  }

  // Delete a selected book by its MongoDB document ID.
  DeleteBook(id: string): Observable<any> {
    const API_URL = `${this.REST_API}/delete-book/${encodeURIComponent(id)}`;
    return this.httpClient.delete(API_URL, { headers: this.httpHeaders })
      .pipe(catchError(this.handleError));
  }

  handleError(error: HttpErrorResponse) {
    const errorMessage = error.error instanceof ErrorEvent
      ? error.error.message
      : `Error Code: ${error.status}\nMessage: ${error.message}`;
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
