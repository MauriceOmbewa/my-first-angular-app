import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


// ***First component***
@Component({
  selector: 'two',
  templateUrl:  './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('my-app');
}

// ***Second component***
@Component({
  selector: 'app-root',
  templateUrl: './try.html'
})

export class Tru {
  crown = "kingpower"
}


@Component({
  selector: 'third',
  // standalone: true,
  templateUrl: './thirdclass.html',
})

export class ThirdClass {
  header = 'Cheking how the third class will be'
  content = "This is the content of the third class"
}