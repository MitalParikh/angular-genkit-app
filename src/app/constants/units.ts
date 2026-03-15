import { GroceryCategory, unitType } from '../models/grocery.types';

export const getCategorySuggestion = (itemName: string) : GroceryCategory=> {
    const lowerName = itemName.toLowerCase();
    if (['milk', 'yogurt', 'cheese', 'butter', 'cream', 'sour cream', 'cream cheese', 'tofu', 'curd', 'paneer'].includes(lowerName)) {
        return GroceryCategory.Dairy;
    }
    if (['bread', 'baguette', 'croissant', 'muffin', 'bun', 'roll', 'pita', 'tortilla'].includes(lowerName)) {
        return GroceryCategory.Bakery;
    }
    if (['pasta', 'rice', 'noodles', 'quinoa', 'couscous', 'barley', 'oats'].includes(lowerName)) {
        return GroceryCategory.Grains;
    }
    if (['carrot', 'broccoli', 'spinach', 'potato', 'onion'].includes(lowerName)) {
        return GroceryCategory.Vegetables;
    }
    if(['sauce', 'juice', 'soda', 'water', 'tea', 'coffee'].includes(lowerName)){
        return GroceryCategory.Beverages;
    }
    if(['chips', 'cookies', 'chocolate', 'candy', 'nuts', 'popcorn'].includes(lowerName)){
        return GroceryCategory.Snacks;
    }
    return GroceryCategory.Fruits;
};

export const getDefaultUnitSuggestion = (itemName: string) : unitType => {
    const lowerName = itemName.toLowerCase();
    switch (getCategorySuggestion(itemName)) {
        case 'Dairy':
            return 'gallon';
        case 'Bakery':
            return 'pcs';
        case 'Grains':
            return 'lb';
        case 'Vegetables':
            return 'pcs';
        case 'Beverages':
            return 'pcs';
        case 'Snacks':
            return 'pcs';
        default:
            return 'pcs';
    }
};

