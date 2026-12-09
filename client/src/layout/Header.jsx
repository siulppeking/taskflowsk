import { Link } from "react-router-dom"

export const Header = () => {
    return (
        <nav>
            <figure>
                <img src="logo.png" alt="Logo" />
            </figure>

            <ul>
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li><Link to="/task">Task</Link></li>
            </ul>

            <div>
                <button>Login</button>
            </div>
        </nav>
    )
}
