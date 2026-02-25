import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Job {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  color: string;
  logo: string;
  highlights: string[];
  tech: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class ExperienceComponent implements AfterViewInit {
  expandedIndex: number | null = null;

  jobs: Job[] = [
    {
      company: 'Betterment',
      role: 'Senior .NET Full Stack Developer',
      period: 'Nov 2024 – Present',
      location: 'New York, NY',
      type: 'FinTech',
      color: '#3b82f6',
      logo: 'B',
      highlights: [
        'Led core digital banking platform modernization using microservices & CQRS architecture',
        'Built ASP.NET Core 8 / C# 12 RESTful APIs powering millions of daily transactions',
        'Architected Angular 15 frontends with real-time data via Azure SignalR',
        'Configured AKS clusters with Docker & Helm for zero-downtime deployments',
        'Integrated Azure APIM, Event Hubs & Cosmos DB for scalable event-driven flows',
        'Maintained 99.9%+ SLA under SOC 2 / PCI DSS compliance requirements',
      ],
      tech: ['ASP.NET Core 8', 'C# 12', 'Angular 15', 'Azure AKS', 'Docker', 'Helm', 'CQRS', 'Cosmos DB', 'Azure APIM', 'Event Hubs'],
    },
    {
      company: 'State of New York',
      role: 'Senior .NET Full Stack Developer',
      period: 'Aug 2020 – Oct 2024',
      location: 'New York, NY',
      type: 'Government / Finance',
      color: '#8b5cf6',
      logo: 'NY',
      highlights: [
        'Built enterprise-scale digital banking modules: deposits, loans & onboarding',
        'Delivered ASP.NET Core 6.0 microservices & Angular 14 frontends for 500k+ users',
        'Implemented RabbitMQ event-driven integration reducing latency by 40%',
        'Established CI/CD pipelines in Azure DevOps with Docker/Kubernetes orchestration',
        'Enforced code quality via SonarQube and JIRA-tracked Agile sprints',
      ],
      tech: ['ASP.NET Core 6', 'Angular 14', 'RabbitMQ', 'Azure DevOps', 'Kubernetes', 'SonarQube', 'Docker', 'MSMQ'],
    },
    {
      company: 'HCA Healthcare',
      role: '.NET Full Stack Developer',
      period: 'May 2018 – Jul 2020',
      location: 'Nashville, TN',
      type: 'Healthcare',
      color: '#10b981',
      logo: 'HCA',
      highlights: [
        'Designed due-diligence & risk assessment systems for HIPAA-compliant workflows',
        'Built ASP.NET Core 3.0 Web APIs & Angular 6 frontends for 200+ clinics',
        'Reduced manual reconciliation by 30%+ via SSIS ETL pipelines',
        'Deployed workloads on Google Cloud Functions, Cloud Build & Cloud Deploy',
        'Integrated Serilog & New Relic for full observability across services',
      ],
      tech: ['ASP.NET Core 3', 'Angular 6', 'MSMQ', 'SSIS', 'GCP Functions', 'Cloud Build', 'Serilog', 'New Relic'],
    },
    {
      company: 'Santander Bank',
      role: '.NET Developer',
      period: 'Sep 2015 – Apr 2018',
      location: 'Boston, MA',
      type: 'Banking',
      color: '#ef4444',
      logo: 'SB',
      highlights: [
        'Modernized member enrollment, claims & provider-network management systems',
        'Built ASP.NET MVC 4.6 / Core 2.2 backends and React 15 frontends',
        'Piloted Blazor Server Preview for internal tooling dashboards',
        'Migrated workloads to AWS ECS Fargate, Lambda, SQS, RDS & S3',
        'Maintained HIPAA / HITECH compliance across all modules',
      ],
      tech: ['ASP.NET MVC', 'React 15', 'Blazor Server', 'AWS ECS', 'Lambda', 'RDS', 'S3', 'CodePipeline'],
    },
    {
      company: 'Discover Financial',
      role: '.NET Developer',
      period: 'Jan 2013 – Aug 2015',
      location: 'Riverwoods, IL',
      type: 'Finance',
      color: '#f59e0b',
      logo: 'DF',
      highlights: [
        'Built government benefit-eligibility & program-administration systems',
        'Developed ASP.NET WebForms apps with ADO.NET & Entity Framework 6',
        'Created SSRS reporting suite for state agency dashboards',
        'Deployed workloads on Amazon RDS, S3, EC2 & IAM with CloudWatch monitoring',
        'Implemented NUnit automated test suites for regression coverage',
      ],
      tech: ['ASP.NET WebForms', 'ADO.NET', 'Entity Framework 6', 'SSRS', 'Amazon RDS', 'S3', 'EC2', 'NUnit'],
    },
  ];

  toggle(i: number): void {
    this.expandedIndex = this.expandedIndex === i ? null : i;
  }

  constructor(private host: ElementRef) {}

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.08 });

    this.host.nativeElement.querySelectorAll('.reveal').forEach((el: Element) => observer.observe(el));
  }
}
