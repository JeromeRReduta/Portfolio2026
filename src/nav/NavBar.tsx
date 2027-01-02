import type { JSX } from "react/jsx-runtime";
import css from "./navbar.module.css";

export default function NavBar(): JSX.Element {
    return <div className={`${css.navbar} dark`}>This is NavBar!</div>;
}
