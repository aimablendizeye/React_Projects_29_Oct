
 import {useState} from 'react'
export default function StudentList () {

const STUDENTS = [
  { id: 1, name: "Alice", age: 22, score: 80 },
  { id: 2, name: "Brian", age: 19, score: 45 },
  { id: 3, name: "Eric", age: 25, score: 50 },
  { id: 4, name: "David", age: 20, score: 49 },
];

    const [sorti,setSorti] = useState([STUDENTS])
    const [pass, setPassed] = useState([STUDENTS])
    const [fail, setFailed] = useState([STUDENTS])

function sorting () {
   setSorti([...STUDENTS].sort((a,b) => a.age-b.age))
}

function passed () {
    setPassed([...STUDENTS].filter (n => n.score >=50).sort((a,b) => a.age-b.age))
}
function failed () {
    setFailed([...STUDENTS].filter (n => n.score < 50).sort((a,b) => a.age-b.age))
}
   
    return (
        <div className="min-h-screen flex flex-col justify-center items-center">
            {STUDENTS.map(student => (
                <p key={student.id}>{student.name}</p>
            ))}

            <button onClick={()=> sorting()} className='w-fit rounded bg-orange-400 px-2 py-1'>sort by age</button>

           <div>
             {sorti.map (elem => (
                <p key={elem.id}>{elem.name}</p>
             ))}
           </div>

            <button onClick={()=> passed()} className='w-fit rounded bg-orange-400 px-2 py-1'>PASSED</button>

            <div>
                {pass.map (elem => (
                  <p key={elem.id}>{elem.name}</p>
                  ))}
            </div>

             <button onClick={()=> failed()} className='w-fit rounded bg-orange-400 px-2 py-1'>FAILED</button>

            <div>
                {fail.map (elem => (
                  <p key={elem.id}>{elem.name}</p>
                  ))}
            </div>

        </div>
    )
}