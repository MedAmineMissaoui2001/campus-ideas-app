import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SUGGESTIONS } from '../../../data/mock-suggestions';
import { CommonModule } from '@angular/common';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-suggestion-detail',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './suggestion-detail.component.html',
  styleUrl: './suggestion-detail.component.css'
})
export class SuggestionDetailComponent implements OnInit {

  suggestion: Suggestion | undefined;

  id!: number;

  constructor(private route: ActivatedRoute, private suggestionService: SuggestionService) {}

  ngOnInit(): void {
    const idString = this.route.snapshot.paramMap.get('id');

    this.id = Number(idString);

    this.suggestionService.getSuggestionById(this.id).subscribe(s => {
      this.suggestion = s.suggestion;
    });

    console.log('ID from route:', this.id);

  }

}
