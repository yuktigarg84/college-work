// import React, { Component } from 'react'

// export class State extends Component {
//     constructor() {
//         super()
//         this.state = {
//             count: 0
            
//         }
//         this.handleDecrement=this.handleDecrement.bind(this)
//     }
//     handleIncrement(){
//         this.setState({
//             count:this.state.count+1
//         })
//     }
//      handleDecrement(){
//         this.setState({
//             count:this.state.count-1
//         })
//     }
    
//     render() {
//         const{count}=this.state
//         return (
//             <div>
//                 <h2>this is stateful component</h2>
//                 <h3>count:{count}</h3>
//                 {/* <button onClick={()=>this.setState({count:count+1})}>Increment </button>
//                 <button onClick={this.handleDecrement}>Decrement</button> */}
//                 <button onDoubleClick={this.handleIncrement.bind(this)}>Increment</button>
//                 <button onClick={this.handleDecrement}>Decrement</button>
//             </div>
//         )
//     }
// }

// export default State

import React, { useState } from 'react';
import {ShoppingCart} from 'react-feather';
import Conditional from './Conditional';
import { ToastContainer, toast } from 'react-toastify';

function State() {
    const[count,setCount]=useState(0)
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")

    const handleIncrement=()=>{
        if(count>4){
            toast("cannot add more than 4")
        }
        else{
            setCount(count+1)
        }
  
    }

      const handleDecrement=()=>{
     if(count>0){
        setCount(count-1)
     }
     else{
        toast("you cannot decrement the value")

     }
    }
    function handleSubmit(x){
        x.preventDefault()
        localStorage.setItem("users",JSON.stringify({email:email,password:password}))
  
    }
    let data=localStorage.getItem("users")
    let json=JSON.parse(data);
    console.log(json.email)
  return (
    <div>
       <ShoppingCart/>
        <form onSubmit={handleSubmit}>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button type="submit">login</button>
        </form>
        <h2>{count}</h2>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleDecrement}>Decrement</button>
        
        <div className='card w-100 h-50 bg-blue-300' data-aos="zoom-out-left">
            <h4>HELLO</h4>
        </div>
        <Conditional/>
        <ToastContainer position="top-center"/>
    </div>
  )
}
export default State