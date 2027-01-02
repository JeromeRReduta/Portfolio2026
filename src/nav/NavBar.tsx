import type { JSX } from "react/jsx-runtime";
import logger from "../logging/logger";
import css from "./navbar.module.css";

// TODO: get assets
export default function NavBar(): JSX.Element {
    return (
        <nav className={`${css.navbar} dark`}>
            <div className={`dark`}>
                Jerome Reduta
                <br />
                Software Dev
            </div>
            <img
                src={null}
                alt="BING BONG"
            />
            <img
                src={null}
                alt="ABOUT"
            />
            <img
                src={null}
                alt="PROJECTS"
            />
            <img
                src={null}
                alt="LINKEDIN"
            />
            <img
                src={null}
                alt="GITHUB"
            />
            <img
                src={null}
                alt="EMAIL"
            />
            <img
                src={null}
                alt="LIGHT/DARK MODE TOGGLE"
            />
            <DontPushMeButton />
        </nav>
    );
}

function mockOnPush() {
    logger.debug("Oh my God why did you do that everything's ruined now");
}

function DontPushMeButton(): JSX.Element {
    return <button onClick={mockOnPush}>DON'T PUSH ME</button>;
}
