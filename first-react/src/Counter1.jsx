
import {useState, useEffect} from 'react'
export default function Counter1 () {

    const [count, setCount] = useState (0)


    return (
        <div className="min-h-screen flex justify-center items-center">
            <button onClick={() => setCount (c => c + 1) } className='bg-orange-400 w-fit px-2 py-1'>{count}</button>

            </>
        </div>
    )
}