import "./App.css";
import About from "./about/About";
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
    return (
        <>
            <NavBar />
            <About />
            <Projects />
        </>
    );
}

export default App;
