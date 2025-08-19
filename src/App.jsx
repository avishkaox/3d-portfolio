import About from "./sections/About";
import Hero from "./sections/Hero";
import Navbar from "./sections/Navbar";
import Projects from "./sections/Projects";

function App() {
  return (
    <main className="max-w-7x2 mx-auto">
      <Navbar text="Avishka" />
      <Hero />
      <About />
      <Projects />
    </main>
  );
}

export default App;
