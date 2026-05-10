import { useState, useEffect } from 'react'

function UserCard() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect( () => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => {
                setUsers(data);
                setLoading(false);
            });
    }, [])

    if (loading) return <h4>Loading...</h4>
    return (
        <>
            <h2>User cards</h2>
            <ul>{users.map(u => 
                <li key={u.id}>
                    <strong>{u.name}</strong> - {u.email} (Company: {u.company.name})
                </li>)}
            </ul>
        </>
    )
}

export default UserCard;