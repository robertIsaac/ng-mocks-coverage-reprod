import { Component, signal } from '@angular/core';
import { Foo } from './foo/foo';

@Component({
  selector: 'app-root',
  imports: [Foo],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
}
