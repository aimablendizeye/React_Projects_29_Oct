
import {useState} from 'react'

export default function DisplayCard () {

    const [status, setStatus] = useState (false)

    function selecting () {
        setStatus(prev => !prev)
    }




    return (
       
    <div className={`mb-4  px-7 py-3 rounded-sm ${status ?"bg-blue-200 border-blue-700" : "bg-amber-100 border-transparent"} `}onClick={selecting} >
        <p className='font-bold text-2xl'>Sample card</p>
        <p className='font-bold '>My card</p>
        <p>click this card to select or deselect it</p>
        <button className="bg-green-300  font-bold w-fit text-white text-sm px-3 py-1 rounded-2xl" >{status ? "selected" : "Not Selected"}</button>

    </div>
        
    )
}