import React from 'react'
import { NavLink } from 'react-router-dom'
function Header() {
  return (
    <nav className='flex justify-between bg-amber-00'>
        <img width="80px" className='rounded-[50%]' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqFDFs_fFoPvTIIr4ugnOhbgFG82hCoHZEfA&s"></img>
        <ul className='flex justify-between p-2 gap-10 text-3xl'>
            <li>
                <NavLink className={({ isActive }) => isActive ? "active text-red-500 bg-amber-50" : "" } to="/">Home</NavLink>
            </li>
            <li>
                <NavLink className={({ isActive }) => isActive ? "active text-red-500 bg-amber-50" : ""} to="/add-user">Add User</NavLink>
            </li>
            <li>
                <NavLink className={({ isActive }) => isActive ? "active text-red-500" : ""} to="/user-list">User List</NavLink>
            </li>
        </ul>
    </nav>
  )
}

export default Header