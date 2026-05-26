import React from 'react'
import Work from './components/Work';
import { useState } from 'react';
import Button from './components/Button';

const App = () => {
  const [count,SetCount]=useState(1)
  const [todo,setTodo]=useState("")
  const [alltodos,setallTodos]=useState([])
   
  
  function onclickhandler(){
    SetCount(count+1);
    const newtodo={
      k:count,
      name:todo
    };
    setallTodos([...alltodos,newtodo])
    console.log("hiii")
  }

   
  const deletetodo=(k)=>{
    const now=alltodos.filter((a)=>{
      return a.k!=k
    })

    setallTodos(now);
    

  }



  return (<>
    <div className='items-center flex flex-col h-screen gap-4 justify-center'>

      <div>
      Enter the todo
      <br></br>
      <input type='text' placeholder='enter todo' className='border-2' onChange={(e)=>{
        setTodo(e.target.value)
      }} ></input>
    </div>

    <Button Click={onclickhandler} text={"add todo"}/>




    <div className='flex flex-col gap-1 justify-center items-center'>
      {alltodos.map((t)=>{
        const no=alltodos.indexOf(t)
        return <Work del={deletetodo} no={no} id={t.k} key={t.k} name={t.name} />

      })}


    </div>

    </div>
    

  </>)
}

export default App;