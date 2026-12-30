

// Multi-field profile
// Create a profile editor with:
// - First name.
// - Last name.
// - Age.
// - Email.
// Requirements:
// 1. Display the full name below the inputs.
// 2. Show whether the user is an adult.
// 3. Add a Reset button.
// 4. Add a Save button that displays the saved profile.
// 5. Changing one field must not affect the others.
// Extra challenge: Disable Save if no field has changed.



import { useState } from "react"

export default function MultField () {
//const [refresh,setRefresh] = useState("")
const [firstName, setFirstName] = useState ("")
const [lastName,setLastName] = useState("")
const [fullName,setFullName] = useState ("")
const [age,setAge] = useState (0)


function handleFirstName (e) {
  setFirstName (e.target.value)
}



function handleLastName (e) {
  setLastName (e.target.value)
}

function handleFullName  () {
    setFullName (`${firstName }  ${lastName}`)
}

function isAdult (e) {
 setAge (e.target.value);

}

function Reset () {
    setFirstName("")
    setLastName("")
    setAge(0)
}


    return (
        <div>

            <div className="flex flex-col gap-2 w-fit">
            <input type="text" value={firstName} onChange={handleFirstName} className="border border-black" />
            <input type="text" value={lastName} onChange={handleLastName} className="border border-black" />
            <input type="number" value={age} onChange={isAdult} className="border border-black" />

            </div>
            
          

        <div className="flex gap-2">
             <button onClick={handleFullName} className="bg-orange-400 py-1 px-2 rounded w-fit">fullName</button>
             <button onClick={Reset} className="bg-blue-400 py-1 px-2 rounded w-fit" >RESET</button>

            
        </div>

        <p>{fullName}</p>
        <p>{age >=18 ? "IsAdult" : "Young"}</p>

              
        </div>
    )

}