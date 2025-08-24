import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Teachers from './pages/Teachers.jsx'
import Courses from './pages/Courses.jsx'
import Student from './pages/Student.jsx'

const router=createBrowserRouter([

{
  path:'/',
  element:<App/>
}
,{
  path:'/teachers',
  element:<Teachers/>
},
{
  path:'/students',
  element:<Student/>
},{
  path:'/courses',
  element:<Courses/>
}


]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
   < RouterProvider router={router}/>
  </StrictMode>,
)
