import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import About from './Pages/About'
import HowWeWork from './Pages/HowWeWork'
import Products from './Pages/Products'
import Careers from './Pages/Career'
import Contact from './Pages/Contact'
import Privacy from './Pages/Privacy'
import Terms from './Pages/Terms'
import License from './Pages/License'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/howwework",
          element:<HowWeWork/>
        },
        {
          path:"/products",
          element:<Products/>
        },
        {
          path:"/careers",
          element:<Careers/>
        },
        {
          path:"/contact",
          element:<Contact/>
        },
        {
          path:"/privacy",
          element:<Privacy/>
        },
        {
          path:"/terms",
          element:<Terms/>
        },
        {
          path:"/license",
          element:<License/>
        },
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App