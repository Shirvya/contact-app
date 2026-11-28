import React from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'

function DeleteData() {

    const { id } = useParams()
    const navigate = useNavigate()

    const handleDelete = () => {
        axios.delete(`https://6b0aa83aad1cde8121140fa6.mockapi.io/api/v1/students/${id}`)
            .then(() => {
                navigate('/view')
            })
    }

    return (
        <div className="popup">
            <h3>Are you sure you want to delete this data?</h3>

            <button onClick={handleDelete}>
                Confirm
            </button>

            <button onClick={() => navigate('/delete')}>
                Cancel
            </button>
        </div>
    )
}

export default DeleteData