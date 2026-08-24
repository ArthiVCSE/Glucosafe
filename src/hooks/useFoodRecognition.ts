import { useState } from 'react';

export interface FoodItem {
  id: string;
  name: string;
  carbs: number;
  protein: number;
  fat: number;
  gi: "Low" | "Medium" | "High";
  impactWarning?: string;
}

const INDIAN_FOOD_DB: FoodItem[] = [
  { id: "1", name: "Aloo Paratha", carbs: 45, protein: 7, fat: 12, gi: "High", impactWarning: "High GI. Expected rapid spike within 45 mins." },
  { id: "2", name: "Masala Dosa", carbs: 38, protein: 5, fat: 8, gi: "High", impactWarning: "High GI. Monitor closely post-meal." },
  { id: "3", name: "Idli (2 pieces)", carbs: 30, protein: 4, fat: 1, gi: "Medium" },
  { id: "4", name: "Roti (1 piece)", carbs: 15, protein: 3, fat: 1, gi: "Medium" },
  { id: "5", name: "Dal Makhani (1 cup)", carbs: 20, protein: 12, fat: 15, gi: "Low" },
];

export function useFoodRecognition() {
  const [recognizing, setRecognizing] = useState(false);
  const [result, setResult] = useState<FoodItem | null>(null);

  const searchFood = (query: string) => {
    const found = INDIAN_FOOD_DB.find(f => f.name.toLowerCase().includes(query.toLowerCase()));
    setResult(found || null);
  };

  const simulateScan = () => {
    setRecognizing(true);
    setResult(null);
    setTimeout(() => {
      setResult(INDIAN_FOOD_DB[0]); // Defaulting to Aloo Paratha for demo
      setRecognizing(false);
    }, 1500);
  };

  return { recognizing, result, searchFood, simulateScan, INDIAN_FOOD_DB };
}
