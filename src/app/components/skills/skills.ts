import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  icon: string;
  level: number;
}

interface Category {
  id: string;
  label: string;
  icon: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent implements AfterViewInit {
  activeTab = 'backend';

  categories: Category[] = [
    {
      id: 'backend',
      label: 'Backend',
      icon: '⚙️',
      skills: [
        { name: 'ASP.NET Core 8', icon: '🔷', level: 98 },
        { name: 'C# 12', icon: '🟣', level: 98 },
        { name: 'Entity Framework', icon: '🗄️', level: 92 },
        { name: 'Web API / REST', icon: '🔗', level: 95 },
        { name: 'CQRS / DDD', icon: '🏗️', level: 88 },
        { name: 'Microservices', icon: '🧩', level: 90 },
        { name: 'SignalR', icon: '⚡', level: 82 },
        { name: 'gRPC', icon: '🔄', level: 78 },
      ]
    },
    {
      id: 'frontend',
      label: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'Angular 17', icon: '🔴', level: 92 },
        { name: 'React 18', icon: '⚛️', level: 85 },
        { name: 'TypeScript', icon: '🟦', level: 94 },
        { name: 'HTML5 / CSS3', icon: '🌐', level: 90 },
        { name: 'RxJS / NgRx', icon: '🔁', level: 85 },
        { name: 'Blazor Server', icon: '🟣', level: 78 },
        { name: 'Bootstrap', icon: '🅱️', level: 88 },
        { name: 'AJAX / jQuery', icon: '⚡', level: 80 },
      ]
    },
    {
      id: 'cloud',
      label: 'Cloud',
      icon: '☁️',
      skills: [
        { name: 'Azure Services', icon: '🔵', level: 92 },
        { name: 'Azure AKS', icon: '🐳', level: 85 },
        { name: 'Azure Functions', icon: '⚡', level: 88 },
        { name: 'Azure Cosmos DB', icon: '🌌', level: 82 },
        { name: 'AWS Lambda', icon: '🟡', level: 82 },
        { name: 'Amazon ECS', icon: '📦', level: 78 },
        { name: 'GCP Functions', icon: '🔴', level: 72 },
        { name: 'Azure APIM', icon: '🔐', level: 85 },
      ]
    },
    {
      id: 'devops',
      label: 'DevOps',
      icon: '🚀',
      skills: [
        { name: 'Docker', icon: '🐳', level: 90 },
        { name: 'Kubernetes', icon: '☸️', level: 82 },
        { name: 'Azure DevOps', icon: '🔵', level: 90 },
        { name: 'GitHub Actions', icon: '⚫', level: 85 },
        { name: 'Terraform', icon: '🟣', level: 78 },
        { name: 'Helm Charts', icon: '⛵', level: 75 },
        { name: 'Jenkins', icon: '🏗️', level: 80 },
        { name: 'Bicep / ARM', icon: '💪', level: 80 },
      ]
    },
    {
      id: 'data',
      label: 'Data',
      icon: '🗄️',
      skills: [
        { name: 'SQL Server', icon: '🗃️', level: 92 },
        { name: 'Azure SQL', icon: '🔵', level: 88 },
        { name: 'MongoDB', icon: '🍃', level: 80 },
        { name: 'Cosmos DB', icon: '🌌', level: 82 },
        { name: 'SSRS / SSIS', icon: '📊', level: 85 },
        { name: 'RabbitMQ', icon: '🐰', level: 82 },
        { name: 'Azure Event Hubs', icon: '📡', level: 80 },
        { name: 'Amazon SQS', icon: '📬', level: 78 },
      ]
    },
  ];

  get activeCategory(): Category {
    return this.categories.find(c => c.id === this.activeTab)!;
  }

  setTab(id: string): void {
    this.activeTab = id;
  }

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
