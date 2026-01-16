import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../features/auth/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(loginUser(formData)).unwrap();
      navigate("/dashboard");
    } catch (err) {
      console.error("Login API full error:", err);
      console.error("Response data:", err.response);
      setError(
        err.response?.data?.msg ||
        JSON.stringify(err.response?.data) ||
        err.message ||
        "Login failed!"
      );
    }


  };

  return (
  <div className="container d-flex justify-content-center align-items-center vh-98 bg-light">
  <div className="card p-4 shadow-lg rounded-lg w-100" style={{ maxWidth: "400px" }}>
    <h2 className="text-center mb-4 text-primary fw-bold">Login</h2>

    <form onSubmit={handleSubmit}>
      <div className="mb-3 input-group input-group-lg">
        <span className="input-group-text bg-white border-end-0">
          <i className="bi bi-envelope-fill text-secondary"></i>
        </span>
        <input
          type="email"
          name="email"
          className="form-control border-start-0"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3 input-group input-group-lg">
        <span className="input-group-text bg-white border-end-0">
          <i className="bi bi-lock-fill text-secondary"></i>
        </span>
        <input
          type="password"
          name="password"
          className="form-control border-start-0"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      {error && (
        <p className="text-danger text-center small fst-italic">{error}</p>
      )}

      <button
        type="submit"
        className="btn btn-primary w-100 py-2 fw-semibold"
      >
        Login
      </button>
    </form>

    <div className="text-center mt-3">
      <p className="small">
        Don’t have an account?{" "}
        <Link to="/register" className="text-decoration-none text-primary fw-bold">
          Register
        </Link>
      </p>
    </div>
  </div>
</div>

  );
};

export default Login;
