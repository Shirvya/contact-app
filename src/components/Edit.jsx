import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'

function Edit() {
  const [Student, setStudent] = useState({})
  const [error, setError] = useState('')

  const go = useNavigate()
  const { id } = useParams()
  


  useEffect(() => {
    axios.get(`https://6b0aa83aad1cde8121140fa6.mockapi.io/api/v1/students/${id}`)
      .then(response => {
        setStudent(response.data)
      })
      .catch(error => console.log(error))
  }, [])


  const updateData = async () => {
    try {
      await axios.put(`https://6b0aa83aad1cde8121140fa6.mockapi.io/api/v1/students/${id}`, Student)
      go('/update')
    } catch (error) {
      console.error('Unable to update contact:', error)
      setError('Unable to update contact. Please try again.')
    }
  }

  return (
    <div>
      <Link to="/update">Back</Link>
      <div className='insert'>
        <input type='text'
          value={Student.name}
          onChange={(e) =>setStudent({...Student,name:e.target.value})}
          placeholder='Enter Name' />

        <input type='text'
          value={Student.age}
          onChange={(e) =>setStudent({...Student,age:e.target.value})}
          placeholder='Enter Age' />

        <input type='text'
          value={Student.course}
          onChange={(e) =>setStudent({...Student,course:e.target.value})}
          placeholder='Enter Course' />

        <input type='text'
          value={Student.email}
          onChange={(e) =>setStudent({...Student,email:e.target.value})}
          placeholder='Enter Email' />

        <input type='text'
          value={Student.mobile}
          onChange={(e) =>setStudent({...Student,mobile:e.target.value})}
          placeholder='Enter mobile' />

        {error && <p className="form-error">{error}</p>}
        <button onClick={updateData}>Update Data</button>
      </div>
    </div>
  )
}

export default Edit
