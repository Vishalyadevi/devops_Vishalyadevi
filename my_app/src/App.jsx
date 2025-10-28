import { useState } from 'react'

import './App.css'

function App() {
  const [name,setname]=useState("");
  const [email,setemail]=useState("");
  const [country,setcountry]=useState("");
  const[gender,setgender]=useState("");
  const[age,setage]=useState("");
  const[agree,setagree]=useState(false);
  const[error,seterror]=useState("");

  const submit=()=>{
    
    const MIN_AGE=18;
    if(!name||!email||!country||!gender||!age||!agree){
      seterror("Please fill all the fields");
  }
  else if(!email.includes("@")||!email.includes(".com")){
    seterror("enter the corrrect email");
  }
  else if(age<MIN_AGE){
    seterror("age must be above 18");
  }
  else{
    seterror("form submitted successfully");
  }
};

return(
  <div>
    <h2>Registration Form</h2>
    <input type="text" placeholder='Name' onChange={(e)=>setname(e.target.value)}/><br/>
    <input type="email" placeholder='Email' onChange={(e)=>setemail(e.target.value)}/><br/>
    <select onChange={(e)=>setcountry(e.target.value)}><br/>
      <option value="">Select Country</option>
      <option value="USA">USA</option>
      <option value="India">India</option>
      <option value="UK">UK</option>
    </select>
    <input type="radio" name="gender" value="Male" onChange={(e)=>setgender(e.target.value)}/>Male
    <input type="radio" name="gender" value="Female" onChange={(e)=>setgender(e.target.value)}/>Female<br/>
    <input type="number" placeholder="Age" onChange={(e)=>setage(e.target.value)}/><br/>
    <input type="checkbox" onChange={(e)=>setagree(e.target.checked)}/>I agree to the terms and conditions<br/>
    <button onClick={submit}>Submit</button><br/>
     <p>{error}</p><br/>
  

  </div>
)
}

export default App
