import "bootstrap/dist/css/bootstrap.css"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./components/Home.tsx"
import Dashboard from "./components/Dashboard.tsx"
import RegisterForm from "./components/RegisterForm.tsx"
import LoginForm from "./components/LoginForm.tsx"
import UserNotFound from "./components/UserNotFound.tsx"
import Navbar from "./components/Navbar.tsx"
import Footer from "./components/Footer.tsx"
import Edit from "./components/Edit.tsx"
import Create from "./components/Create.tsx"
const App = () => {
  return (
    <>
   <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
    <Route path="/register" element={<RegisterForm/>}/>
    <Route path="/login" element={<LoginForm/>}/>
    <Route path="/edit" element={<Edit/>}/>
    <Route path="/create" element={<Create/>}/>
    <Route path="/*" element={<UserNotFound/>}/>
   </Routes>
   <Footer/>
   </BrowserRouter>
    </>
  )
}

export default App
