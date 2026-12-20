// challenge 1 


// import { useState, useEffect } from "react";

// export default function Day1() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
  
//     function handleKey (e) {
//         if (e.key === "Enter") {
//             // e.preventDefault()
//              setCount((c) => c + 1)
   
//         }
//         else if (e.key ==="Backspace") {
//                setCount((c) => Math.max (0, c-1));
//         }

//         else if (e.key === "Escape") {
//          setCount(0);
//         }
//      }

//     // Listening on window means shortcuts work no matter what has focus
//     window.addEventListener("keydown", handleKey);
//     return () => window.removeEventListener("keydown", handleKey);
//   }, []);

//   return (
//     <div>
//       <h1>{count}</h1>
//       <p>{count % 2 === 0 ? "Even" : "Odd"}</p>
//       <button onClick={() => setCount((c) => c + 5)}>+5</button>
//       <p>Enter: +1 | Backspace: -1 | Escape: reset</p>
//     </div>
//   );
// }



//  challenge 2


// import { useState, useEffect, useRef } from "react";

// function usePrevious(value) {
//   const ref = useRef();

//   useEffect(() => {
//     ref.current = value;
//   }, [value]);

//   return ref.current;
// }

// export default function Day1() {
//   const [current, setCurrent] = useState("");
//   const [changes, setChanges] = useState(0);
//   const previous = usePrevious(current) ?? "";

//   function handleChange(e) {
//     setCurrent(e.target.value);
//     setChanges(changes + 1);
//   }

//   let comparison = "-";
//   if (changes > 0) {
//     if (current.length > previous.length) comparison = "Longer";
//     else if (current.length < previous.length) comparison = "Shorter";
//     else comparison = "Same length";
//   }

//   return (
//     <div>
//       <input value={current} onChange={handleChange} placeholder="Type here" />
//       <p>Current: {current || "-"}</p>
//       <p>Previous: {previous || "-"}</p>
//       <p>Changes: {changes}</p>
//       <p>Compared to previous: {comparison}</p>
//     </div>
//   );
// }



// challenge 3 


import { useState } from "react";


export default function Day1 () {
    const [first,setFirst] = useState("")
    const [last,setLast] = useState("")
    const [age,setAge] = useState(0)
    const [email,setEmail] = useState("")
    const [fullName, setFullName] = useState('')
    


    function handleFirst (e) {
        setFirst (e.target.value)
    }
    function handleLast (e) {
        setLast (e.target.value)
    }
    function handleAge (e) {
        setAge (e.target.value)
    }
    function handleEmail (e) {
        setEmail (e.target.value)
    }

    function handleFullName () {

        setFullName (`${first}  ${last}` )
    }

    function handleReset () {
        setFirst("")
        setLast ("")
        setAge(0)
        setEmail ("")
    }

    return (
    <>
     <div className="flex flex-col gap-2 w-fit">
              <input type="text" placeholder="FirstName" value={first} onChange={handleFirst} />
              <input type="text" placeholder="lastName" value={last} onChange={handleLast} />
              <input type="number" placeholder="age" value={age} onChange={handleAge} />
              <input type="text" placeholder="Email" value={email} onChange={handleEmail} />

            <div className="flex gap-3">
                     <button className="bg-orange-300 w-fit rounded py-1 px-2" onClick={handleFullName}>submit</button>

                    <button className="bg-red-300 w-fit rounded py-1 px-2" onClick={handleReset}>Reset</button>

            </div>
            
         

    </div>

    <div>
        <p>FullName : {fullName}</p>
        <p>Status :{age >=18 ? "Adult" : "Young"}</p>
    </div>

   </>
       
       
    )
}