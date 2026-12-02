
import { useState, useEffect } from "react";
import OnClick from "./OnClick";


function OnChange ({OnClick}) {

  



 

    return (
<>
   <div className="min-h-screen flex gap-2 flex-col items-center justify-center">
    <p>Hey good morning </p>
    <button onClick={OnClick} className="bg-blue-500 w-fit rounded-sm px-2 py-1 ">Click me</button>
 
    
   </div>
</>
       

       
    


    )

}


export default OnChange;