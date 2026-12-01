import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Insert() {

    const go=useNavigate()

    const inputRef = useRef(null)
  useEffect(()=>{
    inputRef.current.focus()

  },[])

    const [student,setStudent]=useState({name:"",age:"",course:"",email:"",mobile:""})
    const [error, setError] = useState('')

    const insertData = async (event) => {
        event.preventDefault()
        try {
            await axios.post('https://6b0aa83aad1cde8121140fa6.mockapi.io/api/v1/students', student)
            go('/view')
        } catch (error) {
            console.error('Unable to add contact:', error)
            setError('Unable to add contact. Please try again.')
        }
    }

    return (
        <div>

            
            <div className="insert">
                <form onSubmit={insertData}>
                    <input
                        type="text"
                        ref={inputRef}
                        placeholder='Enter Name'
                        value={student.name}
                        onChange={(e)=>setStudent({...student,name:e.target.value})}
                    />

                    <input
                        type="text"
                        placeholder='Enter Age'
                        value={student.age}
                        onChange={(e)=>setStudent({...student,age:e.target.value})}
                    />

                    <input
                        type="text"
                        placeholder='Enter Course'
                        value={student.course}
                        onChange={(e)=>setStudent({...student,course:e.target.value})}
                    />

                    <input
                        type="text"
                        placeholder='Enter Email'
                        value={student.email}
                        onChange={(e)=>setStudent({...student,email:e.target.value})}
                    />

                    <input
                        type="text"
                        placeholder='Enter Mobile'
                        value={student.mobile}
                        onChange={(e)=>setStudent({...student,mobile:e.target.value})}
                    />

                    {error && <p className="form-error">{error}</p>}
                    <button type="submit">Submit</button>
                </form>
            </div>

        </div>
    )
}

export default Insert