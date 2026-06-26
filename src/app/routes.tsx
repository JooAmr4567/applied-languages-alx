import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { DepartmentsPage } from "./pages/DepartmentsPage";
import { NewsEventsPage } from "./pages/NewsEventsPage";
import { ContactPage } from "./pages/ContactPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "departments", Component: DepartmentsPage },
      { path: "news-events", Component: NewsEventsPage },
      { path: "contact", Component: ContactPage },
    ],
  },
]);
