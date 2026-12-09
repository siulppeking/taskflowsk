import { Link, useNavigate } from "react-router-dom"
import { useState } from "react";

export const Header = () => {

    const navigate = useNavigate();

    const [title, setTitle] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        if (title.trim() === '') return;
        navigate(`/search?title=${title}`);
    }

    return (
        <nav>
            <figure>
                <img src="logo.png" alt="Logo" />
            </figure>

            <ul>
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li><Link to="/task">Task</Link></li>
            </ul>

            <form onSubmit={handleSearch}>
                <input type="text" name="title" value={title} onChange={(e) => setTitle(e.target.value)} 
                placeholder="Search by Title"/>
                <button>Search</button>
            </form>
        </nav>
    )
}
