import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Login from './compon/Login'
import Home from './compon/Home'
const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login/>}/>
        <Route path='/Home' element={<Home/>}/>
    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App;