import { Injectable, signal } from '@angular/core';
import { GroceryCategory, GroceryItem, GroceryListItem } from '../models/grocery.types';

@Injectable({
  providedIn: 'root',
})
export class GroceryService {
  constructor() {}

  private _currentList = signal<GroceryListItem[]>([]);
  readonly list = this._currentList.asReadonly();

  browseItems() : GroceryListItem[] {
    console.log('Browsing grocery items...');
    return this.list();
  }
  browseCategories(category: GroceryCategory) : GroceryListItem[] {
    return this.list().filter(listItem => listItem.item.category === category);
  }

  addItemToGroceryList(item: GroceryItem, quantity: number) {
    console.log(`Adding item ${item.id} with quantity ${quantity} to cart...`);
    this._currentList.update(list => {
      const existingListItemIndex = list.findIndex(listItem => item.id === listItem.item.id);
      if (existingListItemIndex !== -1) {
        const updatedList = [...list];
        updatedList[existingListItemIndex] = { ...updatedList[existingListItemIndex], quantity: updatedList[existingListItemIndex].quantity + quantity };
        return updatedList;
      }
      return [...list, { item, quantity }];
    });
  }
  removeItemFromGroceryList(itemId: string) {
    console.log(`Removing item ${itemId} from cart...`);
    this._currentList.update(list => list.filter(listItem => listItem.item.id !== itemId));
  }

  loadFromLocalStorage(): void {
    console.debug('Loading grocery list from local storage...');
    const storedList = localStorage.getItem('groceryList');
    const parsedList = JSON.parse(storedList ? storedList : '[]');
    this._currentList.set(parsedList);
  }

  updateLocalStorage(item: GroceryItem): void {
    console.debug('Saving grocery list to local storage...');
    const existingList = localStorage.getItem('groceryList');
    if (existingList) {
      const parsedList = JSON.parse(existingList);
      localStorage.setItem('groceryList', JSON.stringify([...parsedList, item]));
    } else {  
      localStorage.setItem('groceryList', JSON.stringify([item]));
    }
  }

}


