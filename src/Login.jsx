import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    // Example: call your login API here

    const isValidUser = true;

    if (isValidUser) {
      localStorage.setItem("token", "abc123");
      navigate("/dashboard");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    // <button onClick={handleLogin}>
    //   Login
    // </button>
    <div>
        
    </div>
  );
}

export default Login;