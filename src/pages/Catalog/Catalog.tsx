import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { useParams } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import { getMeals } from "../../store/meals/meals.slice";
import { getCategories } from "../../store/category/category.slice";

import CategoryList from "../../components/CategoryList/CategoryList";
import MealsList from "../../components/MealsList/MealsList";

const Catalog = () => {
  const { isLoadingCategories, categories } = useAppSelector((state) => state.categories);
  const { isLoadingMeals, error } = useAppSelector((state) => state.meals);
  const params = useParams();
  const dispatch = useAppDispatch();

  const categoryFromURL = params.category;

  useEffect(() => {
    dispatch(getCategories());
  }, []);

  useEffect(() => {
    if (categoryFromURL) {
      dispatch(getMeals(categoryFromURL));
    }
  }, [categoryFromURL]);

  if (isLoadingCategories) return <CircularProgress />;
  if (!categories.length) return;
  if (error) return <div>{error}</div>;

  return (
    <>
      <CategoryList />
      {isLoadingMeals ? <CircularProgress /> : <MealsList />}
    </>
  );
};

export default Catalog;
