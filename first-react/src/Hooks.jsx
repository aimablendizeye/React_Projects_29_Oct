

import {useState,createContext} from 'react' 


export  const userContext =  createContext();

export default function Hooks () {

    const [user,setUser] = useState("Aimable")

    return (
        <div>

            <userContext.Provider value={user}>
                 <DisplayCar user= {user}/>
            </userContext.Provider>

        </div>
    )
}