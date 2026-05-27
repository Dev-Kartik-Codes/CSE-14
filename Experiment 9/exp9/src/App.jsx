import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const { useState } = React;

function App() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    const [users, setUsers] = useState([]);


    function handleSubmit(e) {

        e.preventDefault();

        let newErrors = {};

        if (name === "") {
            newErrors.name = "Enter name";
        }

        if (email === "") {
            newErrors.email = "Enter email";
        }

        if (password.length < 6) {
            newErrors.password = "Password must be 6 characters";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {

            setSuccess("Registration Successful!");

            const newUser = {
                id: users.length + 1,
                name: name,
                email: email
            };

            setUsers([...users, newUser]);

            setName("");
            setEmail("");
            setPassword("");
        }
    }

    return (

        <div className="container">

            <h1>Registration Form</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <div className="error">{errors.name}</div>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <div className="error">{errors.email}</div>

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <div className="error">{errors.password}</div>

                <button type="submit">Register</button>

            </form>

            <div className="success">{success}</div>

            <div className="users">

                <h3>Registered Users</h3>

                <ul>
                    {users.map(user => (
                        <li key={user.id}>
                            {user.name} - {user.email}
                        </li>
                    ))}
                </ul>

            </div>

        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);