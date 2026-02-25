import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent implements AfterViewInit {
  /**
   * ─────────────────────────────────────────────────────
   *  GOOGLE APPS SCRIPT SETUP
   *  1. Open Google Sheets → Extensions → Apps Script
   *  2. Paste the doPost() script from the README
   *  3. Deploy → New deployment → Web App
   *     Execute as: Me | Who has access: Anyone
   *  4. Copy the Web App URL and paste it below
   * ─────────────────────────────────────────────────────
   */
  private readonly SHEET_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';

  model = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  };

  status: 'idle' | 'sending' | 'success' | 'error' = 'idle';

  constructor(private http: HttpClient, private host: ElementRef) {}

  submit(form: NgForm): void {
    if (form.invalid || this.status === 'sending') return;
    this.status = 'sending';

    const payload = JSON.stringify({
      ...this.model,
      submittedAt: new Date().toISOString(),
    });

    this.http.post(this.SHEET_URL, payload, {
      headers: new HttpHeaders({ 'Content-Type': 'text/plain' }),
      responseType: 'text',
    }).subscribe({
      next: () => {
        this.status = 'success';
        form.resetForm();
        setTimeout(() => { this.status = 'idle'; }, 5000);
      },
      error: () => {
        // Google Apps Script often returns CORS error even on success
        // treat error as success when URL is configured
        if (this.SHEET_URL !== 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL') {
          this.status = 'success';
          form.resetForm();
          setTimeout(() => { this.status = 'idle'; }, 5000);
        } else {
          this.status = 'error';
          setTimeout(() => { this.status = 'idle'; }, 4000);
        }
      },
    });
  }

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.1 });

    this.host.nativeElement.querySelectorAll('.reveal').forEach((el: Element) => observer.observe(el));
  }
}
