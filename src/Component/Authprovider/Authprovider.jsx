import { createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../auth.init';
 export const AuthContext=createContext();
const Authprovider = ({children}) => {
  
   const[user,setUser]=useState(null);
   const[load,setLoad]=useState(false)
   const userRegister=(email,pass)=>{
        return createUserWithEmailAndPassword(auth,email,pass);
   } 
    
   useEffect(()=>{
    const unsubscriber=onAuthStateChanged(auth,(currentUser)=>{
        setUser(currentUser)
        setLoad(true)
        // console.log(currentUser);
    })
    return()=>{
        unsubscriber();
    }
   },[])
   const userLogIn=(email,pass)=>{
   return signInWithEmailAndPassword(auth,email,pass)
   }

   const updateUser=(update)=>{
    return updateProfile(auth.currentUser,update)
   }

   const changePass=(email)=>{
    return  sendPasswordResetEmail(auth,email)
   }
   const userLogOut=()=>{
    return signOut(auth);
   }
    
    const googleSign=(googleProvider)=>{
        return signInWithPopup(auth,googleProvider);
    }

   const authUser={
    userLogIn,
    user,
    setUser,
    userRegister,
    userLogOut,updateUser,changePass,googleSign
   }
    return (
        <div>
            <AuthContext value={authUser}>{children}</AuthContext>
        </div>
    );
};

export default Authprovider;