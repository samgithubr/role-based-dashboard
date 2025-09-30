import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext';

type Role = "admin" | "manager" | "user"

const createUser = (id: string, name: string, role: Role) => {
    return { id, name, role }
}

const FakeLoginAPI = async (email: string, password: string) => {
    console.log(email, password);
  
    if (email === "Admin@gmail.com" && password === "123") {
      return { user: createUser("1", "Admin", "admin"), token: "fake-token" };
    }
    if (email === "Manager@gmail.com" && password === "123") {
      return { user: createUser("2", "Manager", "manager"), token: "fake-token" };
    }
    if (email === "User@gmail.com" && password === "123") {
      return { user: createUser("3", "User", "user"), token: "fake-token" };
    }
  
    // 👇 always return something if no match
    throw new Error("Invalid credentials");
  };
  


const PracticeLoginPage: React.FC = () => {

    const [username, setuserName] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const {llogin} = useAuth();


    const handleLoginSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {

            const res = await FakeLoginAPI(username, password);
            console.log(res);
            llogin(res.user,res.token);

        } catch (error) {
            console.log("error : ", error)
        }



    }


    return (

        <div>

            <h1>Login</h1>
            <form action="submit" onSubmit={handleLoginSubmit}>
                <div>
                    <label htmlFor="userName" >User Name</label>
                    <input type="text" placeholder='Enter Email Id' onChange={(e) => setuserName(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="Password">Password</label>
                    <input type="password" onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div>
                    <button type='submit'>Submit</button>
                </div>
            </form>

        </div>

    )
}

export default PracticeLoginPage