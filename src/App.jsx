import React, { useContext, useEffect } from 'react';
import Routing from "./Pages/Router.jsx";
import { DataContext } from "./Components/DataProvider/DataProvider.jsx";
import { Type } from './Utility/action.type.js';
import { auth } from "./Utility/firebase.js"


function App() {
const [{ user }, dispatch] = useContext(DataContext);


useEffect(() => {
  auth.onAuthStateChanged((authUser) => {
    if (authUser) {
      // User is signed in
      dispatch({
        type: Type.SET_USER,
        user: authUser,
      });
    } else {
      // User is signed out
      dispatch({
        type: Type.SET_USER,
        user: null,
      });
    }
  });
}, []);

  
  return <Routing />;
      
    
}

export default App
