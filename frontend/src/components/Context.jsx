import { useEffect } from "react";
import { createContext, useContext, useState } from "react";

const UserContext=createContext()

export const useUser=()=>useContext(UserContext)

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(()=>{
    if(localStorage.getItem('user')){
      setUser(localStorage.getItem('user'))
    }
  },[])

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

