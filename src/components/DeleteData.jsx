import React, { useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'

function DeleteData() {

    const { id } = useParams()
    const navigate = useNavigate()
    const [error, setError] = useState('')

    const handleDelete = async () => {
        try {
            await axios.delete(`https://6b0aa83aad1cde8121140fa6.mockapi.io/api/v1/students/${id}`)
            navigate('/delete')
        } catch (error) {
            console.error('Unable to delete contact:', error)
            setError('Unable to delete contact. Please try again.')
        }
    }

    return (
        <div className="popup">
            <h3>Are you sure you want to delete this data?</h3>
            {error && <p className="form-error">{error}</p>}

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