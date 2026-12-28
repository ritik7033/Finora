import React, { useEffect, useState } from "react";
import axios from "axios"
function Login() {
  const [isEmail, setisEmail] = useState();
  const [password, setpassword] = useState();
  const [showPassword, setShowPassword] = useState(false);


const handleLogin = async () => {
  const API = import.meta.env.VITE_API_URL;
  console.log("API URL:", API);

  try {
    const res = await axios.post(
      `${API}/login`,
      { email: isEmail, password },
      { withCredentials: true }
    );

    if (!res.data.token) {
      alert("Login hua, lekin server ne token nahi bheja");
      return;
    }
  window.location.href = `${import.meta.env.VITE_DASHBOARD_URL}/?token=${res.data.token}`;
  } catch (err) {
    console.log(err.config?.url, err.response?.status, err.response?.data);
    alert(err.response?.data?.message || err.response?.data || err.message);
  }
};


  return (
    <div className="container py-5">
      <div className="row align-items-center justify-content-center g-5">
        <div className="col-lg-5 d-none d-lg-block">
          <h1 className="display-5 fw-semibold typewriter">welcome back</h1>
          <p className="text-muted fs-5 typewriter">Invest smarter. Build your future.</p>
        </div>
        <div className="col-12 col-md-8 col-lg-5">
          <div className="border rounded-4 p-4 p-md-5 shadow-sm bg-white">
            <h2 className="fw-semibold">Login</h2>
            <p className="text-muted mb-4">Login your Account!</p>
            <form >
              <label htmlFor="email" className="form-label">Email</label>
              <input name="email" id="email" className="form-control form-control-lg mb-4" placeholder="you@xample.com" onChange={(e) => setisEmail(e.target.value)} value={isEmail} />
              <label htmlFor="password" className="form-label">Password</label>
              <div className="input-group input-group-lg mb-4">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Enter your password"
                  onChange={(e) => setpassword(e.target.value)}
                  value={password}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <button type="button" className="btn btn-primary btn-lg w-100" onClick={handleLogin}>Login account</button>
            </form>
            <p className="text-center text-muted mt-4 mb-0">Create an account? <a href="/signup">Sign Up</a></p>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Login;