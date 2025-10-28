import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NoteTaking } from './note-taking/note-taking';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NoteTaking],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('my_app');
}
