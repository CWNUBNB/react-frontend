import './App.css'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Home from "./pages/Home.tsx";
import MainLayout from "./layouts/MainLayout.tsx";
import NotFound from "./layouts/NotFound.tsx";
import Accommodation from "./pages/Accommodation.tsx";

function App() {

  return (
    <BrowserRouter>
        <Routes>
            <Route element=<MainLayout/>>
                <Route path="/" element=<Home/>/>
                <Route path="/accommodation" element=<Accommodation/> />
            </Route>
            <Route path="*" element=<NotFound/>/>
        </Routes>
    </BrowserRouter>
  )
}

export default App
