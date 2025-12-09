import HomePage from "./pages/HomePage";
import { createBrowserRouter } from "react-router-dom";
import AboutPage from "./pages/AboutPage";
import AppointmentPage from "./pages/AppointmentPage";
import ContactPage from "./pages/ContactPage";
import ServicePage from "./pages/ServicePage";
import Error404 from "./pages/Error404";

export const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage/>
    },
    {
      path: "/a-propos",
      element: <AboutPage />,
    },
    {
        path: "/rendez-vous",
        element: <AppointmentPage />,
    },
    {
        path: "/contacts",
        element: <ContactPage />,
    },
    {
        path: "/services",
        element: <ServicePage />,
    },
    // Route 404 quand rien ne matche dans la racine
    { path: "*", element: <Error404 /> },
  ]);