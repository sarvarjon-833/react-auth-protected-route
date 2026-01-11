import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom';
import HomePage from './components/pages/HomePage';
import Login from './components/pages/loginPage';
import Profile from './components/pages/profilePage';
import RootLayout from './components/pages/RootLayout';
import ProtectRoute from './components/pages/ProtectRoute';

function App() {

  return (
      <Routes >
        <Route path='/' element = {< RootLayout/>}>
          < Route index element = {<HomePage/>}/>
          < Route path='/login' element = {<Login/>}/>
          < Route element = {<ProtectRoute />}>
             <Route path='/profile' element = {< Profile/>}/>
          </Route>
        </Route>
      </Routes>
  )
}

export default App;
