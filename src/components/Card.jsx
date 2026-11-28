import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function Card() {
  const [Student, setStudent] = useState([])

  const { id } = useParams()


  useEffect(() => {
    axios.get(`https://6b0aa83aad1cde8121140fa6.mockapi.io/api/v1/students/${id}`)
      .then(response => {
        setStudent(response.data)
      })
      .catch(error => console.log(error))
  }, [])

  return (
    <div>
      <Link to="/View">Back</Link>
      <div className='card'>
      <input type='text' value={Student.name} placeholder='Enter Name'/>
      <input type='text' value={Student.age} placeholder='Enter Age'/>     
      <input type='text' value={Student.course} placeholder='Enter Course'/>
      <input type='text' value={Student.email} placeholder='Enter Email'/>
      <input type='text' value={Student.phone} placeholder='Enter Mobile'/>
    </div>
    </div>
  )
}

export default Card
