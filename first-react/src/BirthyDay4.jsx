

import {use, useState} from 'react'

export default function BirthDay4 () {

const [user, setUser] = useState({ name: "Alain", age: 23 });

function incrementAge () {

    setUser ( user =>({...user,age : user.age + 1}))
}

return (
    <div>
              
            <button onClick={incrementAge} className='bg-orange-400 w-fit py-1 px-2 rounded'>BithyDay</button>
            <p>{`${user.name} is ${user.age}`}</p>
  
    </div>
  
)
}