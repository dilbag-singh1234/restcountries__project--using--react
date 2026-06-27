import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Error from './components/Error.jsx';
import CountriesContainer from './components/CountriesContainer.jsx';
import CountryDetails from './components/CountryDetails.jsx';





const router = createBrowserRouter(

  [
  {
    path: "/",
    element: <App/>,
    errorElement: <Error/>,
    children: [
      {
        path: "/",
        element: <CountriesContainer />
      },
      {
        path: '/:country',
        element: <CountryDetails/>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
 <RouterProvider router={router} />
)
