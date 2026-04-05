import { getAccountDetails } from "../api/api";
import { useEffect, useState } from "react";
import { Header } from "./header";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import './profile.css';
export function Profile(){
    const navigate = useNavigate();
    const handleLogOut = async () =>{
    try{
        await signOut(auth);
        navigate('/signup')
        
        alert("logged out successfully");
        
    }
    catch(error){
        alert(error.message);
    }
}
    
return(
    <div>
        {/* <span style={{color: "white" }}>{auth.currentUser.displayName[0]} </span> */}

        <button onClick={handleLogOut}>LogOut</button>
        <button onCl>Favorites</button>
    </div>
)
    

    
}