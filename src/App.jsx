
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Landing from './pages/Landing'
import Projects from './pages/Projects'
import Pnf from './components/Pnf'
import Footer from './components/Footer'
import {ToastContainer} from 'react-toastify'
import { useContext } from 'react'
import { tokenAuthenticationContext } from './context/ContextAPI'


function App() {
      const {isAuthorized}=useContext(tokenAuthenticationContext)
  

  return (
    <>
      <ToastContainer position="top-right" autoClose={5000} theme="colored" />
      <Routes>
        <Route path={'/'} element={<Landing />} />
        <Route path={'/dashboard'} element={isAuthorized?<Dashboard />:<Navigate to={'/login'}/>} />
        <Route path={'/projects'} element={isAuthorized?<Projects />:<Navigate to={'/login'}/>} />
        <Route path={'/login'} element={<Auth />} />
        <Route path={'/register'} element={<Auth insideRegister={true} />} />
        <Route path={'/*'} element={<Pnf />} />

      </Routes>
      <Footer />
    </>
  )
}

export default App
