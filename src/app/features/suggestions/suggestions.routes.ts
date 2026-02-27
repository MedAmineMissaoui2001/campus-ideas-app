import { Routes } from "@angular/router";
import { ListSuggestionComponent } from "./list-suggestion/list-suggestion.component";
import { SuggestionDetailComponent } from "./suggestion-detail/suggestion-detail.component";
import { SuggestionFormComponent } from "./suggestion-form/suggestion-form.component";

export const SUGGESTION_ROUTES: Routes = [
  { path: '', component: ListSuggestionComponent },
  { path: 'add', component: SuggestionFormComponent },
  { path: 'add/:id', component: SuggestionFormComponent },
  { path: ':id', component: SuggestionDetailComponent }
];
