//import Watches from "./components/Watches";
//import Mobiles from "./components/Mobiles";
import { useState } from "react";

function App(){

  let[student,setStudent]=useState("Karnika");
  let[age,setAge]=useState("18")
  
   let name="kaviya";
  function Change(){
    setStudent("Guna");
    name="nikila";
    console.log(name);
    setAge("20");
    
  }
  return(
    <>
    <h1>{student}</h1>
 <h1>{name}</h1>  
 <h1>{age}</h1>
 <button onClick={Change}>Change name</button>

 
 <button onClick={Change}>Change age</button>
 
    </>
  )

}
//<Watches/> <Mobiles/>
//if the value is above return then kaviya will be coming
export default App;