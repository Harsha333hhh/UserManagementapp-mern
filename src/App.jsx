import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import RootLayout from '../components/RootLayout'
import Home from '../components/Home'
import AddUser from '../components/AddUser'
import UserList from '../components/UserList'

function App() {
  const routerObj=createBrowserRouter([
    {
      path:"/",
      element:<RootLayout/>,
      children:[{
        path:"",
        element:<Home/>
      },
      {
        path:"add-user",
        element:<AddUser/>
      },
      {
        path:"user-list",
        element:<UserList/>
      }]
    }
    ])
  return (
    <div>
      <RouterProvider router={routerObj}/>
    </div>
  )
}

export default App