import { Routes } from "@angular/router";
import { ListSuggestionComponent } from "./list-suggestion/list-suggestion.component";
import { SuggestionDetailComponent } from "./suggestion-detail/suggestion-detail.component";


export const SUGGESTION_ROUTES: Routes = [
  { path: '', component: ListSuggestionComponent },

  { path: ':id', component: SuggestionDetailComponent }
];
