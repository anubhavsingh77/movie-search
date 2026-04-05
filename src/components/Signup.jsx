import { useState } from "react";
import { createUserWithEmailAndPassword,updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

export function Signup(){
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [username,setUsername] = useState("");
    const navigate = useNavigate();

    const handleSignup = async () => {
        try{
            const userCredential = await createUserWithEmailAndPassword(auth,email,password);
            await updateProfile(userCredential.user,{
                displayName:username
            });
            alert("Account created");
                navigate('/');


        }catch(error){
            alert(error.message);
        }
    }
    return(
        <>
        <input
            type="text"
            placeholder="username"
            onChange={(e)=>setUsername(e.target.value)}
        />
        <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
        />
        <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleSignup}>Sign Up</button>
        <NavLink to="/login">

        <button>Already has an account</button>
        </NavLink>

        </>
    );
}