import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Disclaimer from './Disclaimer.jsx'
import './index.css';
import {createBrowserRouter, RouterProvider} from "react-router";

let router = createBrowserRouter([
  {
    path: "/projetos/comic-cosmic-rays",
    Component: App
  },
  {
    path: "/projetos/comic-cosmic-rays/disclaimer",
    Component: Disclaimer
  }
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />,
);
