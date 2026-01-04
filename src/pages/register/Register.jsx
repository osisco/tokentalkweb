import { useNavigate } from "react-router-dom";
import "./register.scss";
import { AuthContext } from "../../context/authContext";
import { useContext } from "react";

const Register = () => {
  const { register } = useContext(AuthContext); // Use the register function from AuthContext
  const navigate = useNavigate();
  
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const registeredUser = await register(); // Wait for the register function to complete
      if (registeredUser) {
        navigate("/"); // Redirect to the main page after successful registration
      }
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  

  return (
    <div className="register">
      <div className="card">
        <div className="left">
          <h1>tokentalk</h1>
          <p>A whole new experience</p>
        </div>
        <div className="right">
          <h1>Connect Wallet</h1>
          <form>
            <button onClick={handleRegister}>Connect (metamask)</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
