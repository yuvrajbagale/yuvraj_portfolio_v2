import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollService } from './services/scroll.service';
import { ThemeService } from './services/theme.service';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { CertificationsComponent } from './components/certifications/certifications.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent, HeroComponent, AboutComponent,
    SkillsComponent, ExperienceComponent, ProjectsComponent,
    CertificationsComponent, ContactComponent
  ],
  template: `
    <div class="noise">
      <app-navbar></app-navbar>
      <main>
        <app-hero></app-hero>
        <app-about></app-about>
        <app-skills></app-skills>
        <app-experience></app-experience>
        <app-projects></app-projects>
        <app-certifications></app-certifications>
        <app-contact></app-contact>
      </main>
      <footer class="footer">
        <div class="container">
          <div class="footer-content">
            <p class="footer-text">
              Designed & Built with ❤️ by
              <span class="gradient-text">Yuvraj Bagale</span>
            </p>
            <p class="footer-sub">Angular 21 · TypeScript · SCSS</p>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .footer {
      padding: 40px 0;
      border-top: 1px solid var(--border);
      text-align: center;
    }
    .footer-text {
      font-size: 15px;
      color: var(--text-secondary);
      margin-bottom: 6px;
    }
    .footer-sub {
      font-family: 'Fira Code', monospace;
      font-size: 12px;
      color: var(--text-muted);
    }
  `]
})
export class App implements OnInit {
  private scrollService = inject(ScrollService);
  private themeService = inject(ThemeService);

  ngOnInit() {
    this.scrollService.initReveal();
  }
}
