import { Component } from '@angular/core';
import { ListSuggestionComponent } from "./features/suggestions/list-suggestion/list-suggestion.component";
import { HeaderComponent } from './core/header/header.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet ,HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
}
