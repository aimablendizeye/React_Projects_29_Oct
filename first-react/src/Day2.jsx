
//Day 2 challenge 1

import { useState } from "react";


// import { useState } from 'react'

// const STUDENTS = [
//   { id: 1, name: "Alice", age: 22, score: 80 },
//   { id: 2, name: "Brian", age: 19, score: 45 },
//   { id: 3, name: "Eric", age: 25, score: 50 },
//   { id: 4, name: "David", age: 20, score: 49 },
// ];

// export default function Day2 () {
//   const [passed,setPassed] = useState([])
//   const [failed,setFailed] = useState([])
//   const [sort, setSort] = useState ([])
//   const [number,setNumber] = useState(0)
//   const [search,setSearch] = useState("")
//   const [average,setAverage] = useState(0);

// function searching (e){
//   setSearch(e.target.value)
// }
//  const filteredStudents = STUDENTS.filter((student) => 
//   student.name.toLowerCase().includes(search.toLowerCase()))


//   function studentsPassed ()  {
//     const pass = STUDENTS.filter((student) => student.score >= 50)
//     setPassed(pass)
//     setFailed([])
//     setSort([])
//     setNumber(pass.length)
//     setAverage( pass.reduce((a,b) => a + b.score,0)/number)

//   }

//   function studentFailed () {
//     const fail = STUDENTS.filter(student => student.score <50)
//     setFailed (fail)
//     setSort([])
//     setPassed([])
//     setNumber(fail.length)
//      setAverage( fail.reduce((a,b) => a + b.score,0)/number)
//   }

//   function sorting () {
//     const sorted = STUDENTS.sort ((a,b)=> a.score - b.score )
//     setSort(sorted)
//     setFailed([])
//     setPassed([])
//     setNumber(sorted.length)
//     setAverage( sorted.reduce((a,b) => a + b.score,0)/number)
//   }


//  return (
//   <div className='min-h-screen flex flex-col justify-center items-center'>

//     <input type="text" placeholder='type a name of student' className='border border-black w-fit' value={search} onChange={searching} />

   
//    {search.trim() !==0 && (
//     filteredStudents.length > 0 ? (

//       <div>

//         {filteredStudents.map((student) => 
//         <div key={student.id}>

//              <p>name :{student.name}, age :{student.age} ,score :{student.score}</p>
           

//         </div>
//         )}

//       </div>

//     ) : (
//       <p>Student not find</p>
//     )
//    )}

//    <div className='flex gap-3'>

//      <button className='bg-orange-400 w-fit py-1 px-2 rounded' onClick={studentsPassed}>PASSED</button>

//      <button className='bg-red-400 w-fit py-1 px-2 rounded' onClick={studentFailed}>FAILED</button>
//     <button className='bg-gray-400 w-fit py-1 px-2 rounded' onClick={sorting}>SORTING</button>

//    </div>
   
//     {passed.map((student) => (
//       <>
//              <p key={student.id}>{student.name}</p>  
                
//       </>     
//     ))}
//     {failed.map((student) => 
//     <>
//       <p key={student.id}>{student.name}</p>
    
//       </>
//     )}

//     {sort.map ((student)=> 
//     <>
//        <p key={student.id}>{student.name}</p>
        

//     </>
  
//     )}

//      <p>Number of Students :{number}</p>
//      <p>Average : {average}</p>    
     

//   </div>
 
// )
// }



// Day 2 challenge 2


import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Laptop", price: 1000, quantity: 1 },
  { id: 2, name: "Mouse", price: 25, quantity: 2 },
  { id: 3, name: "Keyboard", price: 50, quantity: 1 },
];

export default function Day2() {
  const [products, setProducts] = useState(PRODUCTS);

  // change is +1 or -1
  function updateQuantity(id, change) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(1, p.quantity + change) } : p
      )
    );
  }

  function removeProduct(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  // Derived values: recalculated on every render
  const totalItems = products.reduce((sum, p) => sum + p.quantity, 0);
  const subtotal = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const discount = subtotal > 500 ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <ol>
        {products.map((product) => (
          <li key={product.id}>
            <p className="bg-gray-100 shadow-sm mb-3 mt-2 px-10">
              {`Name: ${product.name}, Price: $${product.price}, Qnt: ${product.quantity}`}
            </p>

            <div className="flex gap-2">
              <button className="bg-orange-400 rounded py-1 px-2" onClick={() => updateQuantity(product.id, 1)}>
                ADD
              </button>
              <button className="bg-red-400 rounded py-1 px-2" onClick={() => updateQuantity(product.id, -1)}>
                REDUCE
              </button>
              <button className="bg-gray-400 rounded py-1 px-2" onClick={() => removeProduct(product.id)}>
                DELETE
              </button>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 text-center">
        <p>Total items: {totalItems}</p>
        <p>Subtotal: ${subtotal}</p>
        <p>Discount: ${discount}</p>
        <p className="font-bold">You have to pay ${total}</p>
      </div>
    </div>
  );
}



