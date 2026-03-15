import { HttpClient } from '@angular/common/http';
import { computed, effect, Injectable, signal } from '@angular/core';
import { GroceryItem, SmartSuggestion } from '../models/grocery.types';


@Injectable({
  providedIn: 'root',
})
export class AiGroceryAssistant {

 smartSuggestions = signal<SmartSuggestion[]>([]);
 isLoading = signal(false);
 error = signal<any>(null);

  constructor(private http: HttpClient) {}

  // smartSuggestions = computed(() => {
  //   return this.smartSuggestions();
  // });

  // isLoading = this.isLoading.asReadonly();
  // error = this.error.asReadonly();

  generateSmartSuggestions(items: GroceryItem[]) {
    console.log('Requesting smart grocery suggestions from AI service...');
    this.isLoading.set(true);
    this.http.post<SmartSuggestion[]>('/api/smart-suggestions', { items }).subscribe(
      (suggestions) => {
        this.smartSuggestions.set(suggestions);
        this.isLoading.set(false);
      },
      (error) => {
        this.error.set(error);
        this.isLoading.set(false);
      }
    );
  }

  clearSuggestions() {
    console.log('Clearing smart grocery suggestions...');
    this.smartSuggestions.set([]);
  }
}
