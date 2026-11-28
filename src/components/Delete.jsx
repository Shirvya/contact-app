import axios from 'axios'
import React, { use, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Delete() {
  const [students, setstudents] = useState([])

    // step 2
    useEffect(() => {
        axios.get("https://6b0aa83aad1cde8121140fa6.mockapi.io/api/v1/students")
            .then(response => {
                // console.log(response.data)      // ismain jo .data use kiya hai wo console main sirf data ko show karega na ki pura response object ko
                setstudents(response.data)
            }
            )
            .catch(error => console.log(error))
    }, [])

    // step 3
    const list = students.map((student) => (<tr key={student.id}>
        <td>{student.id}</td>
        <td>{student.name}</td>
        <td>{student.age}</td>
        <td>{student.course}</td>
        <td>{student.email}</td>
        <td>{student.mobile}</td>
        <td align="center">
            <Link to={`/deletedata/${student.id}`}>DeleteData</Link>
        </td>
    </tr>
    ))

    return (
        <div className="main">
            <table border="1" width="100%" cellSpacing="5px">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Course</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Active</th>
                    </tr>
                </thead>
                <tbody>
                    {list}
                </tbody>
            </table>
        </div>
    )
}

export default Delete
