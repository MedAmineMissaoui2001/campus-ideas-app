import { Component } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-list-suggestion',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent {

  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.',
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes:10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec unsystème de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes:0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: 'Mise en place d\'un programme de récompenses pour motiver les employéset reconnaître leurs efforts.',
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes:0
    },
    {
      id: 4,
      title: 'Moderniser l\'interface utilisateur',
      description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.',
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes:0
    },
  ];

  filteredSuggestions: Suggestion[] = [];

  ngOnInit() {
    this.filteredSuggestions = [...this.suggestions];
  }

  searchSuggestions(value?: string) {
    const search = value?.toLowerCase() ?? '';

    this.filteredSuggestions = this.suggestions.filter(s =>
      s.title.toLowerCase().includes(search) ||
      s.category.toLowerCase().includes(search)
    );
  }


  likeSuggestion(id: number) {
    const suggestion = this.suggestions.find(s => s.id === id);
    if (suggestion) {
      suggestion.nbLikes++;
    }
  }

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
