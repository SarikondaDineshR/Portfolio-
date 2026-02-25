import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));

// Cursor glow effect
document.addEventListener('mousemove', (e: MouseEvent) => {
  const el = document.getElementById('cursorGlow');
  if (el) {
    el.style.left = e.clientX + 'px';
    el.style.top  = e.clientY + 'px';
  }
});
