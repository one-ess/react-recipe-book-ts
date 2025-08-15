import { FC } from "react";
import s from "./Main.module.scss";

type Props = {
  children: React.ReactNode;
};

const Main: FC<Props> = ({ children }) => {
  return (
    <main className={s.main}>
      <div className={s.container}>{children}</div>
    </main>
  );
};

export default Main;
