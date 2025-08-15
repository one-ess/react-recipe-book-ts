import { useAppSelector } from "../../store/store";
import { List } from "@mui/material";
import MealsItem from "../MealsItem/MealsItem.tsx";

import s from "./MealsList.module.scss";

const MealsList = () => {
  const { meals } = useAppSelector((state) => state.meals);

  return (
    <List className={s.list}>
      {meals.map((meal) => {
        return <MealsItem key={meal.idMeal} {...meal}></MealsItem>;
      })}
    </List>
  );
};

export default MealsList;
