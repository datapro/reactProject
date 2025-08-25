import React, {useState} from 'react';


const UseState=()=>{
    const [value, setValue]=useState("Random Title")


    const handleClick=()=>{
        if(value==="Random"){
            setValue('useState Basic Example')
        }else{
            setValue("Basic Example")
        }
    }
    return(
        <div>
            <h1>{value}</h1>
            <button onClick={handleClick}>Click Me</button>
        </div>
    )
}

export default UseState