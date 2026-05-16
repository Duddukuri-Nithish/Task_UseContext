import React from 'react'
import Home from './components/Home';
import{MyContext} from './context/context';


function App() {
  let data = "Nithish Duddukuri";
  return (
    <div>
      <MyContext.Provider value={data}>
        <Home></Home>
      </MyContext.Provider>
       
    </div>
  )
}





export default App