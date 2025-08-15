import { Link } from "react-router-dom";
import { AppBar, Box, Typography, Container } from "@mui/material";

import s from "./Header.module.scss";

const Header = () => {
  return (
    <AppBar className={s.header} elevation={3}>
      <Container className="container">
        <Box className={s.wrapper}>
          <Typography variant="h5" component="h1">
            React Recipe Book
          </Typography>
          <Box className={s.actions}>
            <Link className={s.button} to="/">
              Главная
            </Link>
            <Link className={s.button} to="/catalog/Beef">
              Каталог
            </Link>
          </Box>
          <Link className={s.button} to="#">
            Repo
          </Link>
        </Box>
      </Container>
    </AppBar>
  );
};

export default Header;
