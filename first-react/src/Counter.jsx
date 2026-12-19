
// State : is data that component remembers between renders

// it changes : User action ( like click, typing)
// it update ( it will update when state change)

// Practical part 
import { useState } from "react"

export default function Counter () {
     const [counter , setCounter]  = useState (0)

     function increment () {
        setCounter (c => c + 1)
     }

    return(
        <div className="min-h-screen flex flex-col items-center justify-center gap-5 text-2xl">

        <p className="shadow-sm bg-gray-300 w-fit px-5 py-1">{counter}</p>
        <button onClick={increment} className="bg-orange-600 w-fit rounded px-2 py-1 ">Add</button>

        </div>
       
    )
}