import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import { Login } from './components/Login'
import { Route, Routes } from 'react-router-dom'
import { Dashboard } from './components/Dashboard'
import ProtectedRoutes from './hooks/ProtectedRoutes'
import { CartItems } from './components/CartItems'
import { ViewProduct } from './components/ViewProduct'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route element={<ProtectedRoutes />}>
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/cartitems' element={<CartItems />} />
          <Route path='/productdetail/:id' element={<ViewProduct />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
