import { useState } from "react";


export function BirthDay () {
    const [user, setUser] = useState({ name: "Alain", age: 23 });


    return (
        <div className="">
            <button  onClick={() => setUser(U => ({...U, age: U.age + 1
                }))}
                className="bg-blue-500 rounded w-fit p-2">
                BirthDay
            </button>
            <p>{`${user.name} is ${user.age}`}</p>
        </div>
    )
}