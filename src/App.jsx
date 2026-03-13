import {use, useEffect, useState} from 'react'
import Student from "./Student";
import Trafficsignal from './Traffic'

function App(){
    const [showtable,setTable] = useState(false)
    // useEffect(()=>{alert()},[])

    const [students, setStudents] = useState([
    { id: 1, name: "Ali", age: 20, course: "CS" },
    { id: 2, name: "Sara", age: 21, course: "SE" },
    { id: 3, name: "Ahmed", age: 22, course: "IT" }
  ]);

    const deleteStudent = (id) => {
    const updatedStudents = students.filter((s) => s.id !== id);
    setStudents(updatedStudents);
  };

  const [count,setCount] = useState(0);


  return(
    <>
      {/* { showtable && <Student data={students} onDelete={deleteStudent}/>}
      <button onClick={() => setTable(!showtable)}>Click me to Show the 'TABLE'</button>
      <button onClick={() => setCount(count+1)}> set count</button>
      <p>{count}</p> */}
      
      <Trafficsignal/>
      
    </>
  )
}

export default App