import { Route, Routes } from "react-router-dom";
import SmoothScroll from "./components/SmoothScroll";
import RouteCurtain from "./components/RouteCurtain";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectCaseStudy from "./pages/ProjectCaseStudy";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
    <SmoothScroll />
    <RouteCurtain>{display => (
      <Routes location={display}>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectCaseStudy />} />
          <Route path="about" element={<About />} />
          <Route path="experience" element={<Experience />} />
          <Route path="resume" element={<Resume />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    )}</RouteCurtain>
    </>
  );
}
