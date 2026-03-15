import { Component, inject, Injectable, OnInit } from '@angular/core';
import { AiGroceryAssistant } from '../services/ai-grocery-assistant';
import { GroceryItem, SmartSuggestion } from '../models/grocery.types';
import { get } from 'http';
import { getCategorySuggestion, getDefaultUnitSuggestion } from '../constants/units';

@Component({
    selector: 'app-home-page',
    imports: [],
    template: `<h1>Make smart suggestions!</h1>
    <p>Welcome to the Smart Grocery Assistant application. This app leverages AI to provide intelligent grocery suggestions based on your shopping habits and preferences.</p>
    <p>Get started by adding items to your grocery list and let the AI suggest what else you might need!</p>  
    <input id="groceryInput" type="text" placeholder="item1, item2..."/>
    <button (click)="makeSmartSuggestions()">Make Smart Suggestions</button>
    @if(isLoaded) {
    <p>Here are some smart suggestions for you:</p>
    <ul>
      @for(suggestion of suggestions; track suggestion.item.id) {
        <li>
          <strong>{{suggestion.item.name}}</strong> (Category: {{suggestion.item.category}}, Priority: {{suggestion.priority}}) - Reason: {{suggestion.reason}}
        </li>
      }
        @empty {
        <li>No suggestions available at the moment.</li>
      }
    </ul>
    } @else if(isLoading) {
      <p>Loading suggestions...</p>
    } 
    @if(error) {
      <p>Error loading suggestions. Please try again later.</p>
    }`,
    styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements OnInit {

  

  constructor(private AiGroceryAssistant: AiGroceryAssistant) { }
  suggestions: SmartSuggestion[] | undefined = undefined;
  isLoaded: boolean | undefined = undefined;
  isLoading: boolean | undefined = undefined;
  error: Error | null = null;



  ngOnInit(): void {
    console.log('Home Page Component Loaded on browser!');
  }

  makeSmartSuggestions() {

    console.debug('Make Smart Suggestions button clicked!');
    this.clearLoadingParams();
    const itemNames: string[] = (document.getElementById('groceryInput') as HTMLInputElement).value.split(',').map(item => item.trim());
    const groceryItems: GroceryItem[] = itemNames.map(name => { return {
      id: Math.random().toString(36).substring(2), // Generate a random id
      name: name,
      quantityUnit: getDefaultUnitSuggestion(name) || 'pcs', // Default unit, can be improved with better logic
      category: getCategorySuggestion(name) || undefined, // Default category, can be improved with better logic
      Description: '',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  });

    this.AiGroceryAssistant.generateSmartSuggestions(groceryItems);
    this.suggestions = this.AiGroceryAssistant.smartSuggestions();
    this.isLoading = this.AiGroceryAssistant.isLoading();
    this.isLoaded = !this.AiGroceryAssistant.isLoading() && this.suggestions.length > 0;
    this.error = this.AiGroceryAssistant.error();
    console.log('Smart Suggestions requested for items:', groceryItems);
 }

  private clearLoadingParams() {
    this.isLoaded = undefined;
    this.isLoading = undefined;
    this.error = null;
  }
}


