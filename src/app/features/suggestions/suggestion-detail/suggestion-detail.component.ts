import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SUGGESTIONS } from '../../../data/mock-suggestions';
import { CommonModule } from '@angular/common';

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

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const idString = this.route.snapshot.paramMap.get('id');

    this.id = Number(idString);

    this.suggestion = SUGGESTIONS.find(s => s.id === this.id);

  }

}
