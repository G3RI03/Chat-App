import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Chat from './Pages/Chat/Chat'
import ProfileUpdate from './Pages/ProfileUpdate/ProfileUpdate'
import Login from './Pages/Login/Login' // <-- make sure this exists
import 'react-toastify/dist/ReactToastify.css';
 import { ToastContainer,} from 'react-toastify';

const App = () => {
  return (
    <>
    <ToastContainer/>
    
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/chat' element={<Chat />} />
        <Route path='/profile' element={<ProfileUpdate />} />
      </Routes>
    </>
  )
}

export default App
