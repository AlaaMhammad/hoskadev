import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./pages/Home";
import Solutions from "./pages/Solutions";
import Expertise from "./pages/Expertise";
import Realisations from "./pages/Realisations";
import About from "./pages/About";
import Contact from "./pages/Contact";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "solutions", Component: Solutions },
      { path: "expertise", Component: Expertise },
      { path: "realisations", Component: Realisations },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
    ],
  },
]);
