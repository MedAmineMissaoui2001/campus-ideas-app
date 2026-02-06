import { Routes } from '@angular/router';
import { HomeComponent } from './core/home/home.component';
import { ListSuggestionComponent } from './features/suggestions/list-suggestion/list-suggestion.component';
import { NotfoundComponent } from './core/notfound/notfound.component';

export const routes: Routes = [

  // Default route redirecting to /home
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Static routes
  { path: 'home', component: HomeComponent },

  // { path: 'listSuggestion', component: ListSuggestionComponent },
  {
    path: 'suggestions',
    loadChildren: () => import('./features/suggestions/suggestions.routes')
      .then(m => m.SUGGESTION_ROUTES)
  },

  // Wildcard route for not found routes (404)
  { path: '**', component: NotfoundComponent }

];
