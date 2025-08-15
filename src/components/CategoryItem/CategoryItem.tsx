import { FC } from "react";
import { Link, useParams } from "react-router-dom";
import { Category } from "../../store/category/types";
import { CardMedia, ListItem, Typography } from "@mui/material";

import s from "./CategoryItem.module.scss";

const CategoryItem: FC<Category> = (props) => {
  const { strCategoryThumb, strCategory } = props;

  const params = useParams();
  const currentCategory = params.category;

  return (
    <ListItem className={`${s.item} ${strCategory === currentCategory ? s.itemActive : ""}`}>
      <Link className={s.card} to={`/catalog/${strCategory}`}>
        <CardMedia className={s.img} component="img" src={strCategoryThumb} alt={strCategory} />
        <Typography className={s.title}>{strCategory}</Typography>
      </Link>
    </ListItem>
  );
};

export default CategoryItem;
