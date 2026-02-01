import { Component } from '@angular/core';
import { ListSuggestionComponent } from "./core/list-suggestion/list-suggestion.component";
import { HeaderComponent } from './core/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListSuggestionComponent, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
}
