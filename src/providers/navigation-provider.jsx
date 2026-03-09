import { BrowserRouter, Routes, Route } from "react-router";
import  Learn  from "../pages/Learn";
import  Home  from "../pages/Home";
import  SignUp from "../pages/SignUp";
import  SignIn  from "../pages/SignIn";

export function NavigationProvider(){
    return(
       <BrowserRouter>
        <Routes>
            <Route index element={<Home />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
        </Routes>
       </BrowserRouter>
    )
}