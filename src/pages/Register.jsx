import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../features/auth/authSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(registerUser(formData)).unwrap();
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed!");
    }
  };

  return (
  <div className="container d-flex justify-content-center align-items-center vh-98 bg-light">
  <div className="card p-4 shadow-lg rounded" style={{ maxWidth: "400px", width: "100%" }}>
    <h2 className="text-center mb-4 text-success fw-bold">Register</h2>

    <form onSubmit={handleSubmit}>
      <div className="mb-3 input-group input-group-lg">
        <span className="input-group-text bg-white border-end-0">
          <i className="bi bi-person-fill text-secondary"></i>
        </span>
        <input
          type="text"
          name="name"
          className="form-control border-start-0"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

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

      <div className="mb-3 input-group input-group-lg">
        <span className="input-group-text bg-white border-end-0">
          <i className="bi bi-telephone-fill text-secondary"></i>
        </span>
        <input
          type="text"
          name="contactNumber"
          className="form-control border-start-0"
          placeholder="Contact Number"
          value={formData.contactNumber}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3 input-group input-group-lg">
        <span className="input-group-text bg-white border-end-0">
          <i className="bi bi-geo-alt-fill text-secondary"></i>
        </span>
        <input
          type="text"
          name="address"
          className="form-control border-start-0"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />
      </div>

      {error && (
        <p className="text-danger text-center small fst-italic">{error}</p>
      )}

      <button type="submit" className="btn btn-success w-100 py-2 fw-bold">
        Register
      </button>
    </form>

    <div className="text-center mt-3">
      <p className="small">
        Already have an account?{" "}
        <Link to="/login" className="text-decoration-none text-primary fw-semibold">
          Login
        </Link>
      </p>
    </div>
  </div>
</div>

  );
};

export default Register;
