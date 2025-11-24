import { Route, Routes } from 'react-router-dom'
import Home from './Components/Pages/Home'
import Details from './Components/Details/Details'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
   <>
   <ToastContainer position='top-right' autoClose={3000}/>
   <Routes>
    <Route  path='/' element={<Home/>}/>
    <Route  path='/details' element={<Details/>}/>
   </Routes>
   </>
  )
}

export default App