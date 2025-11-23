import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./signUp.css";

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    location: "",
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("user");
    if (auth) navigate("/");
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear the field error when typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.mobile) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Mobile number must be 10 digits";
    }

    if (!formData.location.trim()) newErrors.location = "Location is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result) {
        setShowSuccess(true); // Show success modal

        localStorage.setItem("user", JSON.stringify(result.result));
        localStorage.setItem("token", JSON.stringify(result.auth));
      }
    } catch (error) {
      console.error("Registration error:", error);
      setErrors((prev) => ({
        ...prev,
        form: "Failed to register. Please try again.",
      }));
    }
  };

  return (
    <div className="form1">
      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Account Created Successfully!</h2>
            <p>Your account has been created. Would you like to login now?</p>
            <button onClick={() => navigate("/login")} className="login-btn">
              Login Now
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <span>Sign Up</span>

        {errors.form && (
          <div
            className="form-error"
            style={{ color: "red", marginBottom: "10px" }}
          >
            {errors.form}
          </div>
        )}

        <div className="inputBox">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder=" "
            className={errors.name ? "error" : ""}
          />
          <label>Name</label>
          {errors.name && <div className="error-message">{errors.name}</div>}
        </div>

        <div className="inputBox">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder=" "
            className={errors.email ? "error" : ""}
          />
          <label>Email</label>
          {errors.email && <div className="error-message">{errors.email}</div>}
        </div>

        <div className="inputBox">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder=" "
            className={errors.password ? "error" : ""}
          />
          <label>Password</label>
          {errors.password && (
            <div className="error-message">{errors.password}</div>
          )}
        </div>

        <div className="inputBox">
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            placeholder=" "
            className={errors.mobile ? "error" : ""}
          />
          <label>Mobile Number</label>
          {errors.mobile && (
            <div className="error-message">{errors.mobile}</div>
          )}
        </div>

        <div className="inputBox">
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder=" "
            className={errors.location ? "error" : ""}
          />
          <label>Location</label>
          {errors.location && (
            <div className="error-message">{errors.location}</div>
          )}
        </div>

        <button type="submit">Sign Up</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
