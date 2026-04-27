import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './style.css'

export default function Crud() {

    const [users, setUsers] = useState([])
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [editedId, setEditedId] = useState()
    const [isupdate, setIsUpdate] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [validation, setValidation] = useState(true)


    // adding Item
    const addingItem = async () => {
        const trimmedName = name.trim()
        const trimmedEmail = email.trim()
        if (!name || !email) return setValidation(false)
        const lastUser = users[users.length - 1]
        const userId = lastUser.id + 1
        try {
            const fetching = await axios.post('https://jsonplaceholder.typicode.com/users', { name: trimmedName, email: trimmedEmail })
            const responseData = fetching.data
            const newData = { ...responseData, id: userId }
            setUsers([...users, newData])
            setName('')
            setEmail('')
            setValidation(true)
        } catch (e) {
            setError('Please check it once adding fields')

        }
    }

    //update items

    const handleEdit = async (id) => {
        const userDetails = users.find((items) => items.id === id)
        if (userDetails) {
            setEditedId(userDetails.id)
        }
        setIsUpdate(true)
        setName(userDetails.name)
        setEmail(userDetails.email)
    }

    const handleUpdate = async () => {
        try {
            const trimmedName = name.trim()
            const trimmedEmail = email.trim()
            const postingData = await axios.put(`https://jsonplaceholder.typicode.com/users/${editedId}`, { name: trimmedName, email: trimmedEmail })
            const updateuser = users.map((items) =>
                items.id === editedId ? { ...items, name: trimmedName, email: trimmedEmail } : items
            )
            setUsers(updateuser)
            setName('')
            setEmail('')
            setIsUpdate(false)


        } catch (e) {
            setError('error in Update. PLeas check it once')

        }
    }

    //delete Item

    const handleDelete = async (id) => {
        try {
            const deleting = await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)

            const filtersData = users.filter((items) => items.id !== id)
            setUsers(filtersData)

        } catch (e) {
            setError('User is not Delete. Something is happenging')

        }
    }

    //Getting Items

    useEffect(() => {
        setLoading(true)
        try {
            const response = async () => {
                const fetching = await axios.get('https://jsonplaceholder.typicode.com/users')
                setUsers(fetching.data)
            }
            response()
            setLoading(false)
        } catch (e) {
            setError('error is happengin in fetching')

        }
    }, [])

    if (loading) return 'Loadning ...'
    if (error) return error

    return (
        <div>
            <h2>Data Users</h2>
            <div className='main-input-container'>
            <div className='adding-container'>
                <input className='input-style' type='text' placeholder='Enter username' value={name} onChange={(e) => setName(e.target.value)} />
                <input className='input-style' type='email' placeholder='Enter Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                <button className='button-3' onClick={isupdate ? handleUpdate : addingItem}>{isupdate ? 'Update' : 'Add'}</button>
            </div>
            </div>
            <p className='error-message'>{validation ? '' : 'Fields are required'}</p>
            <div className="table-container">
                <table className="styled-table">
                    <thead>
                        <tr>
                            <th>S.no</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Options</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.map((items) => (
                                <tr key={items.id}>
                                    <td>{items.id}</td>
                                    <td>{items.name}</td>
                                    <td>{items.email}</td>
                                    <td><button className='button-1' onClick={() => handleEdit(items.id)}>Update</button> <button className='button-42' onClick={() => handleDelete(items.id)}>Delete</button></td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
