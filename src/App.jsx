import React, { useState } from 'react'
import Nav from './component/nav'
import "./App.css"


const App = () => {
  const [count, setCount] = useState(0)



  return (
    <>
    <Nav name= {"Emmanuel"} age={20}/>
    <Nav name= {"Gina"} age={30} />
    <Nav name= {"Samuel"} age={80}/>

    <button onClick={()=>{
      setCount(count +1)
    }}>click to Update</button>

    <h1>{count}</h1>
  
    </>
  )
}

export default App













// const App = () => {
//   const name = "Regina"
//   const age = "22"


//   return (
//     <>
//     <h1>hello {name} i am {age} years ol</h1>
//     <p>Welcome to react mehn</p>
      
//     </>
//   )
// }

// export default App
