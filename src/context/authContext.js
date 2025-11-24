"use client";
// import { createContext, useContext, useState } from "react";

import { createContext, useContext, useState } from "react";

const UserContext = createContext(null);

export const UserProvider = ({ children, initialUser }) => {
  const [user, setUser] = useState(initialUser || null);

  const userInfo = { user, setUser };

  return (
    <UserContext.Provider value={userInfo}>{children}</UserContext.Provider>
  );
};

// Custom hook to use the user context easily
export const useUser = () => useContext(UserContext);
