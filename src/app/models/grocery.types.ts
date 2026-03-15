export interface GroceryItem{
    id: string;
    name: string;
    quantityUnit: WeightUnit | CountUnit | Pack;
    category: GroceryCategory;
    Description: string;
    createdAt: Date;
    updatedAt: Date;
}
export enum GroceryCategory{
    Vegetables = 'Vegetables',
    Fruits = 'Fruits',
    Dairy = 'Dairy',
    Bakery = 'Bakery',
    Grains = 'Grains',
    Beverages = 'Beverages',
    Snacks = 'Snacks'
}
export interface cart{
    items: GroceryItem[];
    totalPrice: number;
}
export interface GroceryListItem{
    item: GroceryItem;
    quantity: number;
}
export type WeightUnit = 'kg' | 'g' | 'lb' | 'oz' | 'gallon';
export interface Weight{
    value: number;
    unit: WeightUnit;
}
export type CountUnit = 'pcs' | 'dozen';
export type unitType = WeightUnit | CountUnit | Pack;

export interface Pack{
    unit: CountUnit | WeightUnit;
}

export interface SmartSuggestion{
    item: GroceryItem;
    reason: string;
    priority: 'High' | 'Medium' | 'Low';
}