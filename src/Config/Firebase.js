// src/services/auth.js
import { auth, db } from "../firebase/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";

export const signup = async (username, email, password) => {
  try {
    // Create user with Firebase auth
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    // Store user info in Firestore
    await setDoc(doc(db, "users", user.uid), {
      id: user.uid,
      username: username.toLowerCase(),
      email,
      name:"",
      avatar:"",
        bio:"Hey,there im using Chat App",
        lastSeen:Date.now(),
      
    });

    await setDoc(doc(db,"chats",user.uid),{
        chatData:[]
    });

    console.log(" User registered successfully!");
    return user;

  } catch (error) {
    console.error
    toast(error.code)

  }
};
