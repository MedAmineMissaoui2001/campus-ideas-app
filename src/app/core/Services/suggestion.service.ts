import { Injectable } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

  /* private suggestionList: Suggestion[] = [
      {
        id: 1,
        title: 'Organiser une journée team building',
        description: 'Suggestion pour organiser une journée de team building...',
        category: 'Événements',
        date: new Date('2025-01-20'),
        status: 'acceptee',
        nbLikes: 10
      },
      {
        id: 2,
        title: 'Améliorer le système de réservation',
        description: 'Proposition pour améliorer la gestion des réservations...',
        category: 'Technologie',
        date: new Date('2025-01-15'),
        status: 'refusee',
        nbLikes: 0
      },
      {
        id: 3,
        title: 'Créer un système de récompenses',
        description: 'Mise en place d\'un programme de récompenses...',
        category: 'Ressources Humaines',
        date: new Date('2025-01-25'),
        status: 'refusee',
        nbLikes: 0
      },
      {
        id: 4,
        title: 'Moderniser l\'interface utilisateur',
        description: 'Refonte complète de l\'interface utilisateur...',
        category: 'Technologie',
        date: new Date('2025-01-30'),
        status: 'en_attente',
        nbLikes: 0
      }
  ]; */

  suggestionUrl: string = 'http://localhost:3000/suggestions';

  constructor(private httpClient: HttpClient) { }

  getSuggestionsList(): Observable<Suggestion[]> {
    return this.httpClient.get<Suggestion[]>(this.suggestionUrl);
  }

  getSuggestionById(id: number): Observable<any> {
    return this.httpClient.get<{success: boolean, suggestion: Suggestion}>(`${this.suggestionUrl}/${id}`);
  }

  deleteSuggestion(id: number): Observable<any> {
    return this.httpClient.delete(`${this.suggestionUrl}/${id}`);
  }

  addSuggestion(suggestion: Suggestion): Observable<Suggestion> {
    return this.httpClient.post<Suggestion>(this.suggestionUrl, suggestion);
  }

  updateSuggestion(id: number, suggestion: Suggestion): Observable<Suggestion> {
    return this.httpClient.put<Suggestion>(`${this.suggestionUrl}/${id}`, suggestion);
  }

  updateLikes(id: number, currentLikes: number): Observable<Suggestion> {
    console.log(id);
    console.log(currentLikes);
    return this.httpClient.post<Suggestion>(`${this.suggestionUrl}/${id}/like`, { nbLikes: currentLikes + 1 });
  }

  /* getSuggestionsList(): Suggestion[]
  {
    return this.suggestionList;
  } */

}
