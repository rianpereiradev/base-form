import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatIconModule],
  template: ` <router-outlet /> `,
  styles: [],
})
export class App {
  protected readonly title = signal('base-form');
}
