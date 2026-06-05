import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit, OnDestroy {
  displayText = signal('');
  showCursor = signal(true);
  private roles = ['Frontend Developer.', 'Angular Expert.', 'React Specialist.', 'UI/UX Enthusiast.'];
  private roleIdx = 0;
  private charIdx = 0;
  private typing = true;
  private timer: any;

  ngOnInit() { this.typeLoop(); }

  typeLoop() {
    const current = this.roles[this.roleIdx];
    if (this.typing) {
      if (this.charIdx <= current.length) {
        this.displayText.set(current.substring(0, this.charIdx++));
        this.timer = setTimeout(() => this.typeLoop(), 80);
      } else {
        this.typing = false;
        this.timer = setTimeout(() => this.typeLoop(), 2000);
      }
    } else {
      if (this.charIdx > 0) {
        this.displayText.set(current.substring(0, --this.charIdx));
        this.timer = setTimeout(() => this.typeLoop(), 40);
      } else {
        this.typing = true;
        this.roleIdx = (this.roleIdx + 1) % this.roles.length;
        this.timer = setTimeout(() => this.typeLoop(), 300);
      }
    }
  }

  ngOnDestroy() { clearTimeout(this.timer); }
}
