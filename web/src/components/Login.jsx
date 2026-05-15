import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apiUrl } from '../assets/apiConfig';

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`${apiUrl}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        toast.success("Login successful!", {
          position: "top-right",
          autoClose: 3000
        });
        navigate("/dashboard")
        localStorage.setItem("userDetails", JSON.stringify(data));
      } else {
        throw new Error("Login failed");
      }

    } catch (error) {
      toast.error("Invalid username or password", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  }

  return (
    <div className='login-container'>
      <form className='login-form' onSubmit={handleSubmit} >
        <h2 className='login-form-h2'>Sign in</h2>

        <label className='login-label'>
          Username
          <input className='login-input'
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
        </label>

        <label className='login-label'>
          Password
          <input className='login-input'
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="password"
            required
          />
        </label>

        <button type="submit" className="login-button">
          Log in
        </button>
      </form>
      <ToastContainer />
    </div>
  )
}
