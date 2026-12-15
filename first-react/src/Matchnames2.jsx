import {useState} from 'react'

export default function Matchnames2 () {
    const [name, setName] = useState ('')
    const [nameChecker, setNameChecker] = useState ('')

    function checkNames (event) {
     setName(event.target.value)
    }

    function result () {
       setNameChecker(name == "john peter" ? "Hello,John Peter!":"wrong name")
    }

    return (
        <div>
       <input onChange={checkNames}
             value={name} 
             type="text"
             placeholder='enter your name'
             className='border border-amber-400 ' />
     <button onClick={result} className='w-fit bg-orange-300 rounded px-2 py-1'>submit</button>
        <p>{nameChecker}</p> 

        </div>
    )
}