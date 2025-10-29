import React,{useState} from 'react';
export default function Form(){
    const[name,setName]=useState('');
   const handleSubmit=(e)=>{
    if(!name){
        alert("Name is required")
    }
    e.preventDefault();
   }
   return(
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter your name" value={name} onChange={(e)=>{setName(e.target.value)}}/>
            <button type="submit">Submit</button>
        </form>
    </div>
   )
}