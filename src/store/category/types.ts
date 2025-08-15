export type Category = {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
};

export interface ICategoryState {
  categories: Category[];
  isLoadingCategories: boolean;
  error: string | null;
}
