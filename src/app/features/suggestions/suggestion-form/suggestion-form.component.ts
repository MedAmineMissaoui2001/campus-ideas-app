import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SUGGESTIONS } from '../../../data/mock-suggestions';

@Component({
  selector: 'app-suggestion-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent implements OnInit {
  suggestionForm!: FormGroup;

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.suggestionForm = this.fb.group({
      title: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.pattern('^[A-Z][a-zA-Z]*$')
        ]
      ],
      description: [
        '',
        [
          Validators.required,
          Validators.minLength(30)
        ]
      ],
      category: [
        '',
        Validators.required
      ],
      date: [
        { value: this.getCurrentDate(), disabled: true },
        Validators.required
      ],
      status: [
        { value: 'en attente', disabled: true },
        Validators.required
      ]
    });
  }

  getCurrentDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  onSubmit(): void {
    if (this.suggestionForm.valid) {
      const nextId = SUGGESTIONS.length > 0 ? Math.max(...SUGGESTIONS.map(s => s.id)) + 1 : 1;

      const newSuggestion = {
        id: nextId,
        title: this.suggestionForm.get('title')?.value,
        description: this.suggestionForm.get('description')?.value,
        category: this.suggestionForm.get('category')?.value,
        date: new Date(this.suggestionForm.get('date')?.value),
        status: this.suggestionForm.get('status')?.value,
        nbLikes: 0
      };

      SUGGESTIONS.push(newSuggestion);
      this.router.navigate(['/suggestions']);
    }
  }

  get title() {
    return this.suggestionForm.get('title');
  }

  get description() {
    return this.suggestionForm.get('description');
  }

  get category() {
    return this.suggestionForm.get('category');
  }

  get date() {
    return this.suggestionForm.get('date');
  }

  get status() {
    return this.suggestionForm.get('status');
  }
}
