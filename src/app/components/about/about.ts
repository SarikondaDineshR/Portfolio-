import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent implements AfterViewInit {
  highlights = [
    { icon: '🏢', value: 'Betterment', label: 'Current Employer', sub: 'New York, NY' },
    { icon: '🌐', value: '3', label: 'Cloud Platforms', sub: 'Azure · AWS · GCP' },
    { icon: '🔒', value: '4+', label: 'Compliance Certs', sub: 'SOC 2 · PCI DSS · HIPAA' },
    { icon: '⚡', value: '99.9%', label: 'SLA Maintained', sub: 'Production Systems' },
  ];

  domains = ['Finance', 'Healthcare', 'Public Sector', 'Digital Banking', 'Insurance'];

  constructor(private host: ElementRef) {}

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    this.host.nativeElement.querySelectorAll('.reveal').forEach((el: Element) => observer.observe(el));
  }
}
