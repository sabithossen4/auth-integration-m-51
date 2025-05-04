import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { auth } from './../firebase.init';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';



const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

const createUser = (email,password) =>{
  setLoading(true);
  return createUserWithEmailAndPassword(auth, email, password);
}

const signInUser = (email,password) =>{ 
  setLoading(true);
  return signInWithEmailAndPassword(auth, email, password);
}

 const signOutUser = () =>{
  setLoading(true);
  return signOut(auth)
 }


// onAuthStateChanged (auth, (currentUser) =>{
//   if(currentUser){
//     console.log('has current user', currentUser)
//   }
//   else{
//     console.log('current user', currentUser)
//   }
//  })

  useEffect(() =>{
    const unSubscribe = onAuthStateChanged(auth, currentUser =>{
      console.log('current User inside useEffect on auth stath change' , currentUser);
      setUser(currentUser);
    })
    return () =>{
      unSubscribe();
      setLoading(false);



    }
  }, [])


  const userInfo = {
    user,
    loading,
    createUser,
    signInUser,
    signOutUser
  }

  return (
    <div>
      <AuthContext value={userInfo}>
          {children}
      </AuthContext>
    </div>
  );
};

export default AuthProvider;