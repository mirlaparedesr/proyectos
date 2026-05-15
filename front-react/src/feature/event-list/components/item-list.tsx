import style from "./item-list.module.css";
import { Link } from "react-router-dom";

export const ItemList = (props: { children?: React.ReactNode }) => {
  return (
    <div className={style.container}>
      <ul className={style.list}>{props.children}</ul>
    </div>
  );
};

export const ItemListRow = (props: {
  to: string;
  name: string;
  date: string;
}) => {
  const formattedDate = new Date(props.date).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <li className={style.item}>
      <Link className={style.item_link} to={props.to}>
        <div className={style.item_name}>{props.name}</div>
        <div className={style.item_date}>
          {formattedDate}
        </div>
      </Link>
    </li>
  );
};
