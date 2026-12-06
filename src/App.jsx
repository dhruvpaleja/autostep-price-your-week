import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import Estimator from "./Estimator.jsx";
import { Nav, Product, How, Final } from "./Sections.jsx";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Product />
        <Estimator />
        <How />
        <Final />
      </main>
    </>
  );
}
