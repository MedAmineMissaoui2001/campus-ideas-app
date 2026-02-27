import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router'; // Added ActivatedRoute
import { SuggestionService } from '../../../core/Services/suggestion.service'; // Added SuggestionService
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent implements OnInit {
  suggestionForm!: FormGroup;
  id!: number;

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

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private actR: ActivatedRoute,
    private suggestionService: SuggestionService
  ) {}

  ngOnInit(): void {
    this.initializeForm();

    this.id = this.actR.snapshot.params['id'];
    if (this.id) {
      this.suggestionService.getSuggestionById(this.id).subscribe((data) => {
        // Patch the form with the data from the database
        data.suggestion.date = new Date(data.suggestion.date).toISOString().split('T')[0];
        this.suggestionForm.patchValue(data.suggestion);
      });
    }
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
      // Use getRawValue() instead of .value to include disabled fields (date, status)
      const suggestionData : Suggestion = this.suggestionForm.getRawValue();

      if (this.id) {
        this.suggestionService.getSuggestionById(this.id).subscribe((data) => {
          suggestionData.nbLikes = data.suggestion ? data.suggestion.nbLikes : data.nbLikes;

          console.log(suggestionData);

          this.suggestionService.updateSuggestion(this.id, suggestionData).subscribe(() => {
            this.router.navigate(['/suggestions']);
          });
        });

      } else {
        suggestionData.nbLikes = 0;

        this.suggestionService.addSuggestion(suggestionData).subscribe(() => {
          this.router.navigate(['/suggestions']);
        });
      }
    }
  }

  get title() { return this.suggestionForm.get('title'); }
  get description() { return this.suggestionForm.get('description'); }
  get category() { return this.suggestionForm.get('category'); }
  get date() { return this.suggestionForm.get('date'); }
  get status() { return this.suggestionForm.get('status'); }
}

