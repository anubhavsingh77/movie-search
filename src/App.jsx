import {Routes,Route} from 'react-router-dom'
import './App.css'
import { HomePage } from './components/HomePage';
import {Categories} from './components/Categories/Categories'
import { Profile } from './components/profile';
import { Signup } from './components/SignUp';
import { Login } from './components/Login';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import { useState,useEffect } from 'react';
import { readFavorite } from './components/database/database';

function App() {
  const [user,setUser] = useState(null);
console.log(import.meta.env);
  


  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
      setUser(currentUser);
    });
    console.log(user);
    return ()=>unsubscribe();
  },[]);

  useEffect(() => {
  if (user) {
    readFavorite(); 
  }
}, [user]);
  
  return (
    

    <Routes>
      <Route path='/' element={<HomePage user={user}/>}/>
      <Route path='movies' element={<Categories/>}/>
      <Route path='signup' element={<Signup/>}/>
      <Route path='login' element={<Login/>}/>
      <Route path='account' element={<Profile/>}/>
    </Routes>
  );
}

export default App
