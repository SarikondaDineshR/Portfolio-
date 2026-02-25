import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class FooterComponent {
  year = new Date().getFullYear();

  scrollTo(href: string): void {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  links = [
    { label: 'About',          href: '#about' },
    { label: 'Skills',         href: '#skills' },
    { label: 'Experience',     href: '#experience' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact',        href: '#contact' },
  ];
}
