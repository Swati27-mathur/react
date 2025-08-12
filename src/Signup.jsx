import React, { useState } from "react";

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phnumber, setPhNumber] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState({});
    const handleSubmit = (e) => {
        e.preventDefault();
        const allerror = {};
        if (!name) { 
            allerror.name = "name is required"; 
            
        }
        if (!email) {
            allerror.email = "email is required";
           
        }
        if (!password){ 
            allerror.password = "password is required";
            
        }
        if (!phnumber) {
            allerror.phnumber = "phnumber is required";
           
        }
        if(Object.keys (allerror).length > 0){
            return setError(allerror);
           
        }

        const data = {
            name,
            email,
            phnumber,
            password,
        };
        console.log(data);
        localStorage.setItem("signupData", JSON.stringify(data));

        setName("");
        setEmail("");
        setPassword("");
        setPhNumber("");
    };
    return (
        <div>
            <title>Signup Form</title>
            <h2>Signup Form</h2>
            <form onSubmit={handleSubmit}>

                <label htmlFor="fullname">Full Name:</label>
                <br />
                <div>
                    <input
                        type="text"
                        id="fullname"
                        name="fullname"
                        value={name}
                        onChange={(e) => setName(e.target.value)}

                    />
                    <br />
                    <br />
                    {error.name && <p style={{ color: 'red' }}>{error.name}</p>}
                </div>
                <label htmlFor="email">Email Address:</label>
                <br />
                <div>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    
                />
                <br />
                <br />
                 {error.email && <p style={{ color: 'red' }}>{error.email}</p>}
                </div>
                <label htmlFor="phnumber">phNumber</label>
                <br />
                <div>
                <input
                    type="number"
                    id="number"
                    name="number"
                    value={phnumber}
                    onChange={(e) => setPhNumber(e.target.value)}
                    
                />
                <br />
                <br />
                 {error.phnumber && <p style={{ color: 'red' }}>{error.phnumber}</p>}
                </div>
                <label htmlFor="Password">Password:</label>
                <br />
                <div>
                <input
                    type="password"
                    id="Password"
                    name="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                   
                />
                <br />
                <br />
                 {error.password && <p style={{ color: 'red' }}>{error.password}</p>}
                </div>
                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
};

export default Signup;
