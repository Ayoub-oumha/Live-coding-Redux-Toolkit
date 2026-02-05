// src/router.jsx
import { createBrowserRouter } from "react-router";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import ErrorBoundary from "./components/ErrorBoundary";
import ProduitList from "./pages/ProduitList";
import Cart from "./components/Cart";

const companiesLoader = async () => {
  const response = await fetch("https://dummyjson.com/products/300");
  if (!response.ok) {
    throw new Error("Failed to fetch companies");
  }
  return response.json();
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { 
        path: "services", 
        element: <Services />,
        loader: companiesLoader,
        errorElement: <ErrorBoundary />
      },
      { path: "contact", element: <Contact /> },
      { path: "product", element: <ProduitList/>},
      { path: "cart", element: <Cart  />},

      
    ],
  },
]);
