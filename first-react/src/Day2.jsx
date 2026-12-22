
//Day 2 challenge 1


import { useState } from 'react'


const STUDENTS = [
  { id: 1, name: "Alice", age: 22, score: 80 },
  { id: 2, name: "Brian", age: 19, score: 45 },
  { id: 3, name: "Eric", age: 25, score: 50 },
  { id: 4, name: "David", age: 20, score: 49 },
];

export default function Day2 () {
  const [passed,setPassed] = useState([])
  const [failed,setFailed] = useState([])
  const [sort, setSort] = useState ([])
  const [number,setNumber] = useState(0)
  const [search,setSearch] = useState("")

function searching (e){
  setSearch(e.target.value)
}
 const filteredStudents = STUDENTS.filter((student) => 
  student.name.toLowerCase().includes(search.toLowerCase()))

  function studentsPassed ()  {
    const pass = STUDENTS.filter((student) => student.score >= 50)
    setPassed(pass)
    setFailed([])
    setSort([])
    setNumber(pass.length)
  }

  function studentFailed () {
    const fail = STUDENTS.filter(student => student.score <50)
    setFailed (fail)
    setSort([])
    setPassed([])
    setNumber(fail.length)
  }

  function sorting () {
    const sorted = STUDENTS.sort ((a,b)=> a.score - b.score )
    setSort(sorted)
    setFailed([])
    setPassed([])
    setNumber(sorted.length)
  }
return (
  <div className='min-h-screen flex flex-col justify-center items-center'>

    <input type="text" placeholder='type a name of student' className='border border-black w-fit' value={search} onChange={searching} />

   
   {search.trim() !==0 && (
    filteredStudents.length > 0 ? (

      <div>

        {filteredStudents.map((student) => 
        <div key={student.id}>

             <p>name :{student.name}, age :{student.age} ,score :{student.score}</p>

        </div>
        )}

      </div>

    ) : (
      <p>Student not find</p>
    )
   )}

   <div className='flex gap-3'>

     <button className='bg-orange-400 w-fit py-1 px-2 rounded' onClick={studentsPassed}>PASSED</button>

     <button className='bg-red-400 w-fit py-1 px-2 rounded' onClick={studentFailed}>FAILED</button>
    <button className='bg-gray-400 w-fit py-1 px-2 rounded' onClick={sorting}>SORTING</button>

   </div>
   
    {passed.map((student) => (
      <>
             <p key={student.id}>{student.name}</p>
            
      </>
      
    ))}

    {failed.map((student) => 
      <p key={student.id}>{student.name}</p>
    )}

    {sort.map ((student)=> 
    <p key={student.id}>{student.name}</p>
    )}

     <p>Number of Students :{number}</p>

  </div>
 
)
}


// Day 2 challenge 2

