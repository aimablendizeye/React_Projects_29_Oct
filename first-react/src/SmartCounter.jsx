

// Build a counter with the following requirements:
// 1. Press Enter anywhere to increment.
// 2. Press Backspace to decrement.
// 3. Press Escape to reset to zero.
// 4. The count cannot go below zero.
// 5. Add a button to increment by 5.
// 6. Show whether the number is even or odd.
// Extra challenge: Keyboard shortcuts must work even after clicking other elements.

// Concepts: useState, useEffect, keyboard events, cleanup, conditional rendering.


import {useState,useEffect} from 'react'

export default function SmartCouter () {
    const [count,setCount] = useState(0);

    useEffect (() =>{

        function handleKey(e) {
              if (e.key ==="Enter") {
            setCount (c => c + 1)
         }

         else if (e.key ==="Backspace") {
            setCount (c => c - 1)
         }

         else if (e.key ==="Escape") {
            setCount (0)
         }
        }
       

         window.addEventListener("keydown",handleKey)

         return () => window.removeEventListener("keydown",handleKey)

    },[])

    return (
     <div>
        <p>{count}</p>
      
     </div>
    )


}