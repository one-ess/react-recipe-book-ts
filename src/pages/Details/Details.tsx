import { useAppDispatch, useAppSelector } from "../../store/store";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getDetails } from "../../store/details/details.slice";
import { Button, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { IDetails } from "../../store/details/types";
import Paper from "@mui/material/Paper";
import s from "./Details.module.scss";

const Details = () => {
  const { details, error, isLoadingDetails } = useAppSelector((state) => state.details);
  const params = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (params.meal) {
      dispatch(getDetails(params.meal));
    }
  }, []);

  if (isLoadingDetails) return <CircularProgress />;
  if (error) return <div>{error}</div>;
  if (!details.length) return;

  const meal = details[0];

  const getIngredients = (): Record<string, string> => {
    let i = 1;
    const ingredients = Object.keys(meal).reduce((acc, key) => {
      if (key === `strIngredient${i}` && meal[key as keyof IDetails]) {
        const ingredient = meal[`strIngredient${i}` as keyof IDetails];
        const measure = meal[`strMeasure${i}` as keyof IDetails];
        if (ingredient && measure) {
          acc[ingredient] = (measure || "").trim();
        }
        i++;
      }
      return acc;
    }, {} as Record<string, string>);
    return ingredients;
  };

  const ingredients = getIngredients();

  return (
    <>
      <Button variant="contained" onClick={() => navigate(-1)}>
        Назад
      </Button>
      <div className={s.card}>
        <h2 className={s.title}>{meal.strMeal}</h2>
        <img className={s.img} src={meal.strMealThumb} alt={meal.strMeal} />
        <span className={s.category}>Category: {meal.strCategory}</span>
        <span className={s.area}>Area: {meal.strArea}</span>
        <p className={s.text}>{meal.strInstructions}</p>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Ingredient</TableCell>
                <TableCell>Measure</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.keys(ingredients).map((key) => {
                return (
                  <TableRow key={key}>
                    <TableCell>{key}</TableCell>
                    <TableCell>{ingredients[key]}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <iframe width="560" height="315" src={`https://www.youtube.com/embed/${meal.strYoutube.slice(-11)}`} title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
      </div>
    </>
  );
};

export default Details;
