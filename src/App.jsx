import React from 'react'
import {  Route, Routes } from 'react-router-dom'
import Home from './Page/Home'
import Uploadvideo from './Components/Uploadvideo'
import Login from './Components/Login'

const App = () => {
  return (
   <div className='app'>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='uploadvideo' element={<Uploadvideo/>}/>
      <Route path='login' element={<Login/>}/>
    </Routes>
   </div>
  )
}

export default App
