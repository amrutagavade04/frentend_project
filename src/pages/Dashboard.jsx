import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout, getUserInfo } from "../features/auth/authSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) {
      dispatch(getUserInfo());
    }
  }, [token, user, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="container mt-5">
  <div className="text-center mb-5">
    <h1 className="display-4 fw-bold text-primary">
      Hello, {user?.name || "User"}!
    </h1>
    <p className="lead text-secondary">Your profile overview</p>
  </div>

  <div className="row g-4 justify-content-center">
    {/* Email Card */}
    <div className="col-md-4">
      <div className="card border-start border-4 border-info shadow-sm h-100">
        <div className="card-body">
          <div className="d-flex align-items-center mb-2">
            <i className="bi bi-envelope-fill fs-2 text-info me-3"></i>
            <h5 className="card-title mb-0 text-info">Email</h5>
          </div>
          <p className="card-text text-dark fw-semibold">{user?.email}</p>
        </div>
      </div>
    </div>

    {/* Contact Card */}
    <div className="col-md-4">
      <div className="card border-start border-4 border-success shadow-sm h-100">
        <div className="card-body">
          <div className="d-flex align-items-center mb-2">
            <i className="bi bi-telephone-fill fs-2 text-success me-3"></i>
            <h5 className="card-title mb-0 text-success">Contact</h5>
          </div>
          <p className="card-text text-dark fw-semibold">{user?.contactNumber}</p>
        </div>
      </div>
    </div>

    {/* Address Card */}
    <div className="col-md-4">
      <div className="card border-start border-4 border-warning shadow-sm h-100">
        <div className="card-body">
          <div className="d-flex align-items-center mb-2">
            <i className="bi bi-geo-alt-fill fs-2 text-warning me-3"></i>
            <h5 className="card-title mb-0 text-warning">Address</h5>
          </div>
          <p className="card-text text-dark fw-semibold">{user?.address}</p>
        </div>
      </div>
    </div>
  </div>

  {/* Logout Section */}
  <div className="text-center mt-5">
    <button
      onClick={handleLogout}
      className="btn btn-danger btn-lg shadow-lg px-5 fw-bold"
    >
      <i className="bi bi-box-arrow-right me-2"></i>Logout
    </button>
  </div>
</div>


  );
};

export default Dashboard;
