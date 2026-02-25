import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  /**
   * Replace this URL with your deployed Google Apps Script Web App URL.
   * See: https://script.google.com → New project → Deploy as Web App
   */
  private readonly GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';

  constructor(private http: HttpClient) {}

  submitContact(data: ContactForm): Observable<any> {
    // Google Apps Script requires no-cors mode; we POST as text/plain
    return this.http.post(this.GOOGLE_SCRIPT_URL, JSON.stringify(data), {
      headers: new HttpHeaders({ 'Content-Type': 'text/plain' }),
      responseType: 'text'
    }).pipe(
      catchError(err => throwError(() => err))
    );
  }
}
