import React,{useState} from 'react';
import  {data} from './data'

const UseStateArray=()=>{
    const [people, setPeople]=useState(data)

     const removeItem=()=>{
        setPeople([])
     }

     const deleteID=(id)=>{
     let newPeople=people.filter((person)=>person.id !==id);
     setPeople(newPeople)
     }
    return(
        <>
        {people.map((person)=>{
        const {id,name,age}=person
            return (
        <div style={{backgroundColor:"#171702ff",  color:"white"}}>
            <h4 key={id} >{id}</h4>
            <h4>{name}</h4>
            <h4>{age}</h4>
            <button onClick={()=>deleteID(id)}>Delete with ID</button>
        </div>
        ) 
        })}
            <button onClick={removeItem}>Clear</button>
    </>
    )
}


export default UseStateArray
