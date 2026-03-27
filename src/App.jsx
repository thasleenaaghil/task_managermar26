import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Completed from './pages/Completed'
import Pending from './pages/Pending'
import { ToastContainer} from 'react-toastify';

function App() {
 

  return (
  <>
    <Header/>
    <Routes>
      <Route path='/' element = {<Home/>}/>
      <Route path='/completed' element={<Completed/>}/>
      <Route path='/pending' element={<Pending/>}/>
    </Routes>
    <Footer/>
     <ToastContainer theme='colored' position='top-center' autoClose={2000} />
  </>
  )
}

export default App
