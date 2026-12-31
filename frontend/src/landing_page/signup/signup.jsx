import axios from "axios";
import React, { useState } from "react";
import toaster, { Toaster } from "react-hot-toast";
import GoogloAuth from "../../controller/google_auth";


function SignUp() {
  const [isName, setisName] = useState("");
  const [isEmail, setisEmail] = useState("");
  const [password, setpassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("")
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setisLoading] = useState(false);

  const handleSignUp = async () => {
    try {
      setisLoading(true)
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/signup`,
        { name: isName, email: isEmail, password: password },
        { withCredentials: true }
      );
      toaster.success(res?.data?.message || "OTP sent to your email.");
      setOtpSent(true);
    } catch (err) {
      setisLoading(false)
      toaster.error(err.response?.data?.message || err.message);
    } finally {
      setisLoading(false)
    }
  };

  const googleverify = async (credentialResponse) => {
   const res= await axios.post(`${import.meta.env.VITE_API_URL}/google/auth`,
       {credential: credentialResponse.credential},
      {withCredentials: true}
    )
    window.location.href=`${import.meta.env.VITE_DASHBOARD_URL}/?token=${res.data.token}`
  }

  const handleisVerify = async () => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/isverify`,
        { email: isEmail, otp: otp },
        { withCredentials: true }
      );
      toaster.success(res?.data?.message || "Account verified.");
      setTimeout(() => {
        window.location.href = "https://finora-blue-beta.vercel.app/";
      }, 1500);
    } catch (err) {
      toaster.error(err.response?.data?.message || err.message);
    }
  };
  return (
    <>
      <Toaster position="top-center" />
      <div className="container py-5">
        <div className="row align-items-center justify-content-center g-5">
          <div className="col-lg-5 d-none d-lg-block">
            <h1 className="display-5 fw-semibold">Start your investing journey.</h1>
            <p className="text-muted fs-5 typewriter">Invest smarter. Build your future.</p>
          </div>
          <div className="col-12 col-md-8 col-lg-5">
            <div className="border rounded-4 p-4 p-md-5 shadow-sm bg-white">
              <h2 className="fw-semibold">Sign up</h2>
              <p className="text-muted mb-4">Create your account to get started.</p>
              <form onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="name" className="form-label">Full name</label>
                <input id="name" name="name" className="form-control form-control-lg mb-3" placeholder="Enter your name" onChange={(e) => setisName(e.target.value)} value={isName} />

                <label htmlFor="email" className="form-label">Email address</label>
                <input id="email" name="email" type="email" className="form-control form-control-lg mb-3" placeholder="you@example.com" onChange={(e) => setisEmail(e.target.value)} value={isEmail} />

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

                <button type="button" className="btn btn-primary btn-lg w-100" onClick={handleSignUp} >
                  {isLoading ? (<><span className="spiner-border spinner-border-sm"></span> Loading...</>) : (otpSent ? "Resend OTP" : "Get OTP")}
                </button>

                {otpSent && (
                  <div className="mt-4">
                    <label htmlFor="OTP" className="form-label">Enter OTP</label>
                    <input id="OTP" name="OTP" type="text" inputMode="numeric" maxLength={6} className="form-control form-control-lg mb-3 text-center" placeholder="6-digit OTP" onChange={(e) => setOtp(e.target.value)} value={otp} />
                    <button type="button" className="btn btn-success btn-lg w-100" onClick={handleisVerify} disabled={isLoading}>Verify OTP</button>
                  </div>
                )}
              </form>
              <div className="mt-4">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <span className="flex-grow-1 border-top" aria-hidden="true" />
                  <span className="small text-muted">OR</span>
                  <span className="flex-grow-1 border-top" aria-hidden="true" />
                </div>

                <div className="d-flex justify-content-center">
                  <GoogloAuth onSuccess={googleverify} />
                </div>
              </div>
              <p className="text-center text-muted mt-4 mb-0">Already have an account? <a href="/login">Log in</a></p>
            </div>
          </div>
        </div>
      </div>
    </>

  )
}
export default SignUp;