
// // challenge 1 : shopping Cart with  siblings 

import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Laptop", price: 1000, quantity: 1 },
  { id: 2, name: "Mouse", price: 25, quantity: 2 },
  { id: 3, name: "Keyboard", price: 50, quantity: 1 },
  { id: 4, name: "Monitor", price: 65, quantity: 2 },
  { id: 5, name: "Printer", price: 77, quantity: 4}
];

export default function Day4 () {

 const [selected,setSelected] =useState([])

  function selecting(product) {
  setSelected((prev) =>
    prev.some((item) => item.id === product.id)
      ? prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      : [...prev, { ...product, quantity: 1 }]
  );
}

function deleting (index) {
    setSelected(prev => prev.filter((item) => item.id !==index) )

}
let totalAmount = 0
for (let item of selected) {
    totalAmount = totalAmount + item.price * item.quantity
}

let totalQuantity = 0;

for (let unit of selected) {
    totalQuantity = totalQuantity + unit.quantity;
}


    return (
        <div className="min-h-screen flex flex-col justify-center items-center">
            {PRODUCTS.map((product) => 
            <ol className="">
                <li key={product.id} className="flex gap-2 mb-3">
                    <p>{product.name} - ${product.price}</p>
                    <button 
                    className="bg-orange-300 w-fit rounded py-1 px-2"
                    onClick={() => selecting(product)} 
                    >Add To Cart</button>


                </li>
            </ol>
            )}
 
             <p>Selected Items </p>

            {selected.map((item) => 
               <li key={item.id} className="flex gap-2 mb-2">
                 {item.name} - ${item.price} ,  Quantity:{item.quantity}
                 
                 <button 
                    className="bg-orange-300 w-fit rounded py-1 px-2"
                    onClick={() => deleting(item.id)} 
                    >Delete</button></li>
            )}
            <p className="font-bold text-lg">Total Quantity : {totalQuantity} items</p>
            <p className="font-bold text-2xl">Total Amount : ${totalAmount}</p>



        </div>
    )
}



// challenge 2  selecing files from the pc 


// import { useRef, useState } from "react";

// export default function Day4() {
//   const inputRef = useRef(null);
//   const [files, setFiles] = useState([]);

//   const handleChange = (e) => {
//     const selected = Array.from(e.target.files);
//     setFiles((prev) => [...prev, ...selected]);
//     e.target.value = ""; // lets you pick the same file again
//   };

//   const removeFile = (index) => {
//     setFiles((prev) => prev.filter((_, i) => i !== index));
//   };

//   return (
//     <div>
//       <button
//         type="button"
//         onClick={() => inputRef.current.click()}
//         aria-label="Add files"
//       >
//         +
//       </button>

//       <input
//         ref={inputRef}
//         type="file"
//         multiple
//         accept="image/*,.pdf,.doc,.docx"
//         onChange={handleChange}
//         style={{ display: "none" }}
//       />

//       <ul>
//         {files.map((file, i) => (
//           <li key={i}>
//             {file.name} ({(file.size / 1024).toFixed(1)} KB)
//             <button type="button" onClick={() => removeFile(i)}>×</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }




// challenge 1 :passing props , it has the same logic with the first one but missing prop 

// import { useState } from "react";

// const PRODUCTS = [
//   { id: 1, name: "Laptop", price: 1000 },
//   { id: 2, name: "Mouse", price: 25 },
//   { id: 3, name: "Keyboard", price: 50 }
// ];

// function ProductList({ addToCart }) {
//   return (
//     <div>
//       <h2>Products</h2>
//       {PRODUCTS.map((product) => (
//         <div key={product.id}>
//           {product.name} - ${product.price}
//           <button onClick={() => addToCart(product)}>Add to Cart</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// function Cart({ cart, removeFromCart }) {
//   let total = 0;
//   for (const item of cart) {
//     total = total + item.price * item.quantity;
//   }

//   return (
//     <div>
//       <h2>Cart</h2>
//       {cart.map((item) => (
//         <div key={item.id}>
//           {item.name} x {item.quantity}
//           <button onClick={() => removeFromCart(item.id)}>Remove</button>
//         </div>
//       ))}
//       <p>Total: ${total}</p>
//     </div>
//   );
// }

// export default function Day4() {
//   const [cart, setCart] = useState([]);

//   function addToCart(product) {
//     const found = cart.find((item) => item.id === product.id);

//     if (found) {
//       // already in the cart: increase its quantity
//       const newCart = cart.map((item) => {
//         if (item.id === product.id) {
//           return { ...item, quantity: item.quantity + 1 };
//         }
//         return item;
//       });
//       setCart(newCart);
//     } else {
//       // not in the cart: add it
//       setCart([...cart, { ...product, quantity: 1 }]);
//     }
//   }

//   function removeFromCart(id) {
//     const newCart = cart.filter((item) => item.id !== id);
//     setCart(newCart);
//   }

//   return (
//     <div>
//       <ProductList addToCart={addToCart} />
//       <Cart cart={cart} removeFromCart={removeFromCart} />
//     </div>
//   );
// }




// Day 4 challenge 2   : Nested click handling 


// import {Heart,Trash, RotateCcw} from 'lucide-react'
// import DisplayCard from './DisplayCard'

// import {useState} from 'react'

// export default function Day4 () {

//     const[favorite,setFavorite] = useState(false)
//     const [isDeleted, setIsDeleted] = useState(false)
  
//     function handleFavorite () {
//         setFavorite (prev => !prev)
//     }

//        function handleDelete() {
//         setIsDeleted(true)
//     }

//     function handleRestore() {
//         setIsDeleted(false)
//     }

//        if (isDeleted) {
//         return (
//             <div className='flex justify-center mt-60'>
//                 <button onClick={handleRestore} className='flex gap-2 bg-green-400 p-2 rounded hover:bg-green-600'>
//                     <RotateCcw />
//                     Restore card
//                 </button>
//             </div>
//         )
//     }

//     return (
//         <div className='flex flex-col gap-2 justify-center items-center mt-60 ml-120 shadow-sm bg-gray-300 w-fit rounded p-4' >

//          <DisplayCard/>
//           <div className='flex gap-30'>

//             <div className={`flex gap-2 bg-gray-400 w-fit p-1 rounded hover:bg-gray-500 ${favorite? "w-fit text-orange-600":""}`} onClick={handleFavorite}>
//             <Heart />
//             <button>Favorite</button>
//             </div>

//             <div className='flex gap-2  bg-blue-400 w-fit p-1 rounded hover:bg-blue-600' onClick={handleDelete}>
//                 <Trash/>
//                 <button>Delete</button>
//             </div>

//           </div>
          
//         </div>
//     )

// }



// Day4 Challenge 3 

// import { useState } from "react";
// import {Palette} from "lucide-react"

// export default function Day4(){
//  const [mode,setMode] = useState (false)


//  function handleMode () {
//  setMode (prev => !prev)
//  }

//  return (
//     <div className={`   ${mode? "bg-black text-white min-h-screen":"bg-white text-black min-h-screen"}`}>
//         <button onClick={handleMode}>
//             <Palette/>
//             Light 
//         </button>
//         <p>This the home page</p>

//     </div>
//  )

// }

