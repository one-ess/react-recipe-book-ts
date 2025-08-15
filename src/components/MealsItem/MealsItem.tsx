import { FC } from "react";
import { Card, CardMedia, ListItem, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { Meal } from "../../store/meals/types";

import s from "./MealsItem.module.scss";

const MealsItem: FC<Meal> = (props) => {
  const { idMeal, strMealThumb, strMeal } = props;

  return (
    <ListItem className={s.item}>
      <Card className={s.card}>
        <CardMedia className={s.img} component="img" src={strMealThumb} alt={strMeal} />
        <Typography className={s.title}>{strMeal}</Typography>
        <Link className={s.button} to={`/meal/${idMeal}`}>
          Рецепт
        </Link>
      </Card>
    </ListItem>
  );
};

export default MealsItem;
