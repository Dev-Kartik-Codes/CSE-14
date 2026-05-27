import React, {useState} from 'react'

function UseState() {
    const [Counter, setCounter] = useState(0);

    const increment=()=>{
        setCounter(Counter+1);
    }
    const decrement=()=>{
        setCounter(Counter-1);
    }
    const reset=()=>{
        setCounter(0);
    }
  return (
    <>
    <h1>{counter}</h1>
    <button onClick={increment}>+</button>
    <button onClick={decrement}>-</button>
    <button onClick={reset}>reset</button>
    </>
  )
}

export default UseState