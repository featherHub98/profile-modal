// UserContext.js
import { createContext } from 'react';

// Create the context with a default value (optional)
export const UserContext = createContext({
  isLogged: false,
  setIsLogged: () => {},
  
});
console.log(JSON.stringify(UserContext.isLogged))