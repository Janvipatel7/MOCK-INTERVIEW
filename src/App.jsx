import { BrowserRouter, Route, Router, Routes } from "react-router-dom"
import Header from "./components/Header"
import Title from "./pages/title"

const App = () => {
  return (
    <div> 
        <BrowserRouter>
            <Routes>
              <Route path="/" element={<Title/>} />
              <Route path="nav" element={<Header/>} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
