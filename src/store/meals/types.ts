export type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

export interface IMealsState {
  meals: Meal[];
  isLoadingMeals: boolean;
  error: string | null;
}
