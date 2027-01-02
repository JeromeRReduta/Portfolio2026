import About from "./about/About";
import css from "./app.module.css";
import "./base.css";
import configs from "./configs/configs";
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
    console.log("configs in main", configs);
    const { app } = css;
    return (
        <section className={`content dark ${app}`}>
            {/** To do: make dark part of a theme context */}
            <header>
                <NavBar />
            </header>
            <main>
                <About />
                <Projects />
            </main>
        </section>
    );
}

export default App;
