import About from "./about/About";
import css from "./app.module.css";
import "./base.css";
import NavBar from "./nav/NavBar";
import Projects from "./projects/Projects";

function App() {
    /** To do:
     *
     * return (
     *
     *  <NavBar />
     *  <About />
     *  <Projects />
     * )
     */
    return (
        <section className={css.app}>
            <NavBar />
            <section className={css.content}>
                <About />
                <Projects />
            </section>
        </section>
    );
}

export default App;
