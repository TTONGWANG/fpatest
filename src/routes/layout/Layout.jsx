import React from 'react'
import { NavBar } from '../../components/navBar/NavBar'
import { Outlet } from 'react-router-dom'
import './layout.scss'

export const Layout = () => {
  return (
    <div>
      <NavBar />
      <Outlet />
    </div>
  )
}
