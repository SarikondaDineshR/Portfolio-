import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss'
})
export class CertificationsComponent implements AfterViewInit {
  certs = [
    {
      title: 'Azure Solutions Architect',
      vendor: 'Microsoft',
      badge: 'Expert',
      badgeColor: '#0078d4',
      logo: 'MSFT',
      logoColor: '#0078d4',
      description: 'Designs and implements Azure solutions including compute, network, storage and security.',
      skills: ['Azure Architecture', 'AKS', 'Cosmos DB', 'APIM', 'Key Vault', 'Bicep'],
      level: 'Expert',
    },
    {
      title: 'Solutions Architect Associate',
      vendor: 'Amazon Web Services',
      badge: 'Associate',
      badgeColor: '#ff9900',
      logo: 'AWS',
      logoColor: '#ff9900',
      description: 'Designs distributed systems on AWS with high availability, cost efficiency and fault tolerance.',
      skills: ['EC2 / ECS', 'Lambda', 'S3 / RDS', 'IAM', 'CloudWatch', 'SQS'],
      level: 'Associate',
    },
  ];

  constructor(private host: ElementRef) {}

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.1 });

    this.host.nativeElement.querySelectorAll('.reveal').forEach((el: Element) => observer.observe(el));
  }
}
