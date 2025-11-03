import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'two',
  // imports: [RouterOutlet],
  templateUrl:  './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('my-app');
}

@Component({
  selector: 'app-root',
  templateUrl: './try.html'
})

export class Tru {
  crown = "kingpower"
}
