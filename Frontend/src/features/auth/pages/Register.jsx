import { useNavigate, Link } from "react-router";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {loading, handleRegister} = useAuth()
  const navigate = useNavigate();
  const handleSubmit = async(e) => {
    e.preventDefault();
    await handleRegister({username,email,password})
    navigate("/")
    
  };
  if(loading){
    return ( <main> <h1>Loading...</h1></main>)
  }
  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>

        <form action="" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input onChange={(e) => {setUsername(e.target.value)}}
              type="username"
              name="username"
              placeholder="username"
              id="username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input onChange={(e) => {setEmail(e.target.value)}} type="email" name="email" placeholder="email" id="email" />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input onChange={(e) => {setPassword(e.target.value)}}
              type="password"
              name="password"
              placeholder="password"
              id="password"
            />
          </div>
          <button className="button primary-button">Login</button>
        </form>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </main>
  );
};

export default Register;
