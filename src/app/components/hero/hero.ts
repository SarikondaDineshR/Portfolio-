import {
  Component, OnInit, OnDestroy, AfterViewInit,
  ElementRef, ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('threeCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  // Typewriter state
  displayedRole = '';
  private roles = [
    '.NET Architect',
    'Cloud Engineer',
    'Full-Stack Developer',
    'Azure Specialist',
    'Microservices Expert'
  ];
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typeInterval: any;

  // Three.js
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private particles!: THREE.Points;
  private animFrame!: number;
  private mouse = { x: 0, y: 0 };

  ngOnInit(): void {
    this.startTypewriter();
  }

  ngAfterViewInit(): void {
    this.initThreeJs();
    this.bindMouseMove();
  }

  ngOnDestroy(): void {
    clearInterval(this.typeInterval);
    cancelAnimationFrame(this.animFrame);
    this.renderer?.dispose();
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('resize', this.onResize);
  }

  private startTypewriter(): void {
    this.typeInterval = setInterval(() => {
      const current = this.roles[this.roleIndex];
      if (this.isDeleting) {
        this.charIndex--;
        this.displayedRole = current.substring(0, this.charIndex);
        if (this.charIndex === 0) {
          this.isDeleting = false;
          this.roleIndex = (this.roleIndex + 1) % this.roles.length;
        }
      } else {
        this.charIndex++;
        this.displayedRole = current.substring(0, this.charIndex);
        if (this.charIndex === current.length) {
          setTimeout(() => { this.isDeleting = true; }, 2000);
        }
      }
    }, 80);
  }

  private initThreeJs(): void {
    const canvas = this.canvasRef.nativeElement;
    const w = canvas.offsetWidth || window.innerWidth;
    const h = canvas.offsetHeight || window.innerHeight;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Scene
    this.scene = new THREE.Scene();

    // Camera
    this.camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000);
    this.camera.position.z = 80;

    // Particle system — floating nodes
    const count = 200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#3b82f6'),
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#06b6d4'),
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3]     = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 1.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });

    this.particles = new THREE.Points(geo, mat);
    this.scene.add(this.particles);

    // Connection lines (geometry lines between close particles)
    this.addConnectionLines(positions, count);

    window.addEventListener('resize', this.onResize);
    this.animate();
  }

  private addConnectionLines(positions: Float32Array, count: number): void {
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.12,
    });

    const maxDist = 30;
    const linePositions: number[] = [];

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = positions[i * 3]     - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxDist) {
          linePositions.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          );
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    this.scene.add(lines);
  }

  private animate = (): void => {
    this.animFrame = requestAnimationFrame(this.animate);
    const t = Date.now() * 0.0003;

    this.particles.rotation.y = t * 0.15;
    this.particles.rotation.x = t * 0.08;

    // Subtle parallax
    this.camera.position.x += (this.mouse.x * 8 - this.camera.position.x) * 0.02;
    this.camera.position.y += (-this.mouse.y * 8 - this.camera.position.y) * 0.02;
    this.camera.lookAt(this.scene.position);

    this.renderer.render(this.scene, this.camera);
  };

  private onResize = (): void => {
    const canvas = this.canvasRef.nativeElement;
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private onMouseMove = (e: MouseEvent): void => {
    this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  private bindMouseMove(): void {
    window.addEventListener('mousemove', this.onMouseMove);
  }

  scrollToAbout(): void {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  }
}
