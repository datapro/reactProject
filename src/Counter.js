import React, {useState} from 'react'

const Counter=()=>{
    const [counter, setCounter]=useState(0)
    const [count, setCount]=useState(0)
   const DecreaseBtn=()=>{
    setCounter(counter - 1)
   }
   const IncreaseBtn=()=>{
    setCounter(counter + 1)
   }
   const ResetBtn=()=>{
    setCounter(0)
   }

   const complexIncreaseBtn=()=>{
    setTimeout(()=>{
        setCount((prevState)=>{
            return prevState + 1
        })
    },3000);
   };
    return (
        <section style={{textAlign:"center"}}>
            <h1>Coouter App</h1>
            <h1>{counter}</h1>
            <div>
            <button onClick={DecreaseBtn}>Decrease</button>
            <button onClick={ResetBtn}>Reset</button>
            <button onClick={IncreaseBtn}>Increase</button>
            </div>
            <h1>Coouter App</h1>
            <h1>{count}</h1>
            <div>
            <button >complexDecrease</button>
  
            <button onClick={complexIncreaseBtn()}>complexIncrease</button>
            </div>
        </section>
    )
}
export default Counter