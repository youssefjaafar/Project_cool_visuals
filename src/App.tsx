import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import SelectedWorks from "./components/SelectedWorks";
import TechStack from "./components/TechStack";
import Journal from "./components/Journal";
import Research from "./components/Research";
import Stats from "./components/Stats";
import Contact from "./components/Contact";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <main>
        <Hero />
        <About />
        <Services />
        <SelectedWorks />
        <TechStack />
        <Journal />
        <Research />
        <Stats />
        <Contact />
      </main>
    </>
  );
}
