import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from "@angular/router";
import { SUGGESTIONS } from '../../../data/mock-suggestions';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent implements OnInit {

  allSuggestions: Suggestion[] = [];

  filteredSuggestions: Suggestion[] = [];

  constructor(private suggestionService: SuggestionService) {}

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions() {
    this.suggestionService.getSuggestionsList().subscribe(data => {
      this.allSuggestions = data;
      this.filteredSuggestions = data;
    });
  }

  searchSuggestions(value?: string) {
    const search = value?.toLowerCase() ?? '';

    this.filteredSuggestions = this.allSuggestions.filter(s =>
      s.title.toLowerCase().includes(search) ||
      s.category.toLowerCase().includes(search)
    );
  }

  deleteSugg(id: number) {
    this.suggestionService.deleteSuggestion(id).subscribe(() => {
      this.loadSuggestions();
    });
  }

  likeSugg(sugg: Suggestion) {
    this.suggestionService.updateLikes(sugg.id!, sugg.nbLikes!).subscribe(() => {
      this.loadSuggestions();
    });
  }


  /* likeSuggestion(id: number) {
    const suggestion = this.suggestions.find(s => s.id === id);
    if (suggestion) {
      suggestion.nbLikes++;
    }
  } */

  AjouterFavoris(id : number) {
    alert("Ajouter aux favoris la suggestion avec l'id : " + id);
  }

  getBadgeClass(status: string): string {
    const s = status.toLowerCase();

    if (s === 'acceptee' || s === 'acceptée') {
      return 'badge-success';
    } else if (s === 'refusee' || s === 'refusée') {
      return 'badge-danger';
    } else if (s === 'en_attente' || s === 'en attente') {
      return 'badge-warning';
    }
    return '';
  }



}
