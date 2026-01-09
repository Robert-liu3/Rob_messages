import { Routes, Route } from 'react-router-dom'
import Login from '../auth/Login';
import SignUp from "../auth/SignUp";

function AppRoutes()  {
    return (
        <Routes>
            <Route path ="/" element={<SignUp/>}/>
            <Route path="/login" element={<Login/>}/>
        </Routes>
    )
}

export default AppRoutes;