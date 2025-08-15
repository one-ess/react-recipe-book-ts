import { useAppSelector } from "../../store/store";
import { List } from "@mui/material";
import CategoryItem from "../CategoryItem/CategoryItem";
import s from "./CategoryList.module.scss";

const CategoryList = () => {
  const categories = useAppSelector((state) => state.categories.categories);

  return (
    <List className={s.list}>
      {categories.map((category) => {
        return <CategoryItem key={category.idCategory} {...category}></CategoryItem>;
      })}
    </List>
  );
};

export default CategoryList;
