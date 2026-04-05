import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import {auth} from "../firebase"
import { useNavigate } from "react-router-dom";

export function Login(){
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        try{
            const userCredential = await signInWithEmailAndPassword(auth,email,password);
            alert("Login successful");
            console.log(userCredential.user);
            navigate("/");
        }catch(error){
            alert(error.message);
        }
    }
    return(
        <>
            <input type="email"
            placeholder="Email"
            onChange={(e)=>setEmail(e.target.value)}
            />

            <input
            type="password"
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}
            />
            <button onClick={handleLogin}>Login</button>
        </>
    );
}