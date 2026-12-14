import { Navigate, Route, Routes } from "react-router-dom";
import SmoothScroll from "./components/SmoothScroll";
import RouteCurtain from "./components/RouteCurtain";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectCaseStudy from "./pages/ProjectCaseStudy";
import About from "./pages/About";
import Lab from "./pages/Lab";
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
          <Route path="experience" element={<Navigate to="/about#experience" replace />} />
          <Route path="lab" element={<Lab />} />
          <Route path="resume" element={<Resume />} />
          <Route path="contact" element={<Navigate to="/#homepage-contact" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    )}</RouteCurtain>
    </>
  );
}
