
// // Day3 challenge 1  ( search with debounce)


// import { useState, useEffect } from "react";

// const PRODUCTS = ["iPhone", "iPad", "MacBook", "Samsung Phone", "Headphones", "Keyboard", "Mouse"];

// // Pretend server: replies after a random time (300ms to 1500ms)
// function fakeSearchApi(term) {
//   const delay = 300 + Math.random() * 1200;

//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const matches = PRODUCTS.filter((name) => name.toLowerCase().includes(term));
//       resolve(matches);
//     }, delay);
//   });
// }

// export default function Day3() {
//   const [query, setQuery] = useState("");               // what the user typed
//   const [results, setResults] = useState([]);           // products found
//   const [searchedTerm, setSearchedTerm] = useState(""); // which word the results belong to
//   const [loading, setLoading] = useState(false);

//   const term = query.trim().toLowerCase();  

//   useEffect(() => {
//     // Empty box: clear everything and do not search
//     if (!term) {
//       setResults([]);
//       setSearchedTerm("");
//       setLoading(false);
//       return;
//     }

//     let isOutdated = false;

//     // Wait 500ms before searching
//     const timerId = setTimeout(async () => {
//       setLoading(true);
//       const data = await fakeSearchApi(term);

//       // The user typed something new, so ignore this old answer
//       if (isOutdated) return;

//       setResults(data);
//       setSearchedTerm(term);
//       setLoading(false);
//     }, 500);

//     // Cleanup: runs before the next effect, when the user types again
//     return () => {
//       clearTimeout(timerId); // cancels a search that has not started
//       isOutdated = true;     // ignores a search that has already started
//     };
//   }, [term]);

//   const showResults = !loading && term !== "" && searchedTerm === term;

//   return (
//     <div style={{ padding: 50 }}>
//       <h2>Product Search</h2>

//       <input
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         placeholder="Type a product name..." className="border border-black w-fit"
//       />

//       {loading && <p>Loading...</p>}

//       {showResults && results.length === 0 && <p>No products found</p>}

//       {showResults && (
//         <ul>
//           {results.map((name) => (
//             <li key={name}>{name}</li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }




// challenge 2  ( Autor-save Editor )


import {useState,useEffect} from 'react'

export default function Day3 () {

  const [text, setText] = useState (() => localStorage.getItem("myText" ||""))
  const [status, setStatus]  = useState ('')

  useEffect (() => {
    const timeId = setTimeout (() => {
       localStorage.setItem("myText",text)
       setStatus("saved well")
    },2000)


    return () => {
      clearTimeout (timeId);
    }
  },[text])

  return (
    <div className="flex flex-col min-h-screen justify-center items-center">
      <p>Text Area :</p>
      <input 
      type="text" 
      placeholder="input a text"
       value={text} 
       onChange={(e) =>
        {setText(e.target.value);

         setStatus("Typing...")} } 
        className="w-fit border-2 border-black rounded " />
      <p>{text}</p> 
      <p>{status}</p>
    </div>
  )
}


// challenge 3  ( window size tracker)



// import { useState, useEffect } from "react";

// export default function Day3 () {

//   const [width,setWidth] = useState (window.innerWidth)
//   const [height,setHeight] = useState (window.innerHeight)
 
//   useEffect (() =>  {
//     function handleResize () {
//       setWidth(window.innerWidth)
//       setHeight(window.innerHeight)
//     }

//     window.addEventListener ("resize" , handleResize )

//     return () => {
//       window.removeEventListener("resize" , handleResize);
//     }

//   },[])


//   return (
//     <div className="flex flex-col gap-3 min-h-screen justify-center items-center">
//       <p>window size tracker</p>
//       <p>width: {width}px</p>
//       <p>Height : {height}px</p>
//     </div>
//   )
// }



