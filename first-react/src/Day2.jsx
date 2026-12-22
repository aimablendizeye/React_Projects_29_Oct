// import { useState } from "react";

// const STUDENTS = [
//   { id: 1, name: "Alice", age: 22, score: 80 },
//   { id: 2, name: "Brian", age: 19, score: 45 },
//   { id: 3, name: "Eric", age: 25, score: 50 },
//   { id: 4, name: "David", age: 20, score: 49 },
// ];

// const PASS_MARK = 50;

// // Returns the average score of a list (0 if the list is empty)
// function getAverage(list) {
//   if (list.length === 0) return 0;

//   let total = 0;
//   for (const student of list) {
//     total += student.score;
//   }
//   return total / list.length;
// }

// export default function Day2() {
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("all");
//   const [sort, setSort] = useState("none");
//   const [aboveOnly, setAboveOnly] = useState(false);

// //   1. Search by name
//   let students = STUDENTS.filter((s) =>
//     s.name.toLowerCase().includes(search.trim().toLowerCase())
//   );



//   // 2. Filter by passed / failed
//   if (status === "passed") {
//     students = students.filter((s) => s.score >= PASS_MARK);
//   }
//   if (status === "failed") {
//     students = students.filter((s) => s.score < PASS_MARK);
//   }

//   // 3. Extra challenge: only students above the current average
//   if (aboveOnly) {
//     const currentAverage = getAverage(students);
//     students = students.filter((s) => s.score > currentAverage);
//   }

//   // 4. Sort by age or score (filter already made a copy, so STUDENTS is safe)
//   if (sort === "ageAsc") students.sort((a, b) => a.age - b.age);
//   if (sort === "ageDesc") students.sort((a, b) => b.age - a.age);
//   if (sort === "scoreAsc") students.sort((a, b) => a.score - b.score);
//   if (sort === "scoreDesc") students.sort((a, b) => b.score - a.score);

//   // 5. Total and average of the students on screen
//   const total = students.length;
//   const average = getAverage(students);

//   return (
//     <div>
//       <h1>Students</h1>

//       <input
//         type="text"
//         placeholder="Search by name"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <select value={status} onChange={(e) => setStatus(e.target.value)}>
//         <option value="all">All</option>
//         <option value="passed">Passed</option>
//         <option value="failed">Failed</option>
//       </select>

//       <select value={sort} onChange={(e) => setSort(e.target.value)}>
//         <option value="none">No sorting</option>
//         <option value="ageAsc">Age: low to high</option>
//         <option value="ageDesc">Age: high to low</option>
//         <option value="scoreAsc">Score: low to high</option>
//         <option value="scoreDesc">Score: high to low</option>
//       </select>

//       <button onClick={() => setAboveOnly(!aboveOnly)}>
//         {aboveOnly ? "Remove above-average filter" : "Show above average"}
//       </button>

//       <p>Total students: {total}</p>
//       <p>Average score: {average.toFixed(1)}</p>

//       {total === 0 ? (
//         <p>No students found.</p>
//       ) : (
//         <ul>
//           {students.map((s) => (
//             <li key={s.id}>
//               {s.name} | Age: {s.age} | Score: {s.score} |{" "}
//               {s.score >= PASS_MARK ? "Passed" : "Failed"}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }


import {useEffect, useState} from 'react'


const STUDENTS = [
  { id: 1, name: "Alice", age: 22, score: 80 },
  { id: 2, name: "Brian", age: 19, score: 45 },
  { id: 3, name: "Eric", age: 25, score: 50 },
  { id: 4, name: "David", age: 20, score: 49 },
];

export default function Day2 () {
  const[display,setDisplay] = useState([])
  const [passed,setPassed] = useState([])
  const [failed,setFailed] = useState([])
  const [sort, setSort] = useState ([])
  const [number,setNumber] = useState(0)

  
  
  useEffect(() => {
        setDisplay(STUDENTS.map((student) => student.name))  
  }, [])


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

    <input type="text" placeholder='type a name of student' className='border border-black w-fit'  />

     {/* {STUDENTS.map((student) => (
     <div key={student.id}>
      <p>{student.name}</p>
      
    </div>
    ))} */}
    <div className=''>
       <p className=''>{display}</p>

    </div>
   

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