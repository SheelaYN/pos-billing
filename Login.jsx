// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Login.css";
// import logo from "../assets/react.svg";

// export default function LoginPage() {
    
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [errors, setErrors] = useState({});

//   const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const newErrors = {};
//     if (!email) newErrors.email = "Email is required";
//     else if (!validateEmail(email))
//       newErrors.email = "Enter a valid email address";

//     if (!password) newErrors.password = "Password is required";
//     else if (password.length < 6)
//       newErrors.password = "Password must be at least 6 characters";

//     setErrors(newErrors);

//     if (Object.keys(newErrors).length === 0) {
//       alert("✅ Login successful!");
//       // Example navigation:
//       // navigate("/dashboard");
//     }
//   };

//   return (
//     <div className="animated-bg">
//       <div className="gradient-layer"></div>
//       <div className="wave"></div>
//       <div className="wave wave2"></div>
//       <div className="wave wave3"></div>

//       <div className="login-container">
//         <div className="left-section">
//           <h1>Welcome Back</h1>
//           <p>Log in to continue your journey of innovation and success.</p>
//         </div>

//         <div className="right-section">
//           <div className="login-box">
//             <div className="image1">
//               <img src={logo} alt="Logo" className="stackly-logo" />
//             </div>

//             <form onSubmit={handleSubmit}>
//               <div className="input-group">
//                 <label htmlFor="email">Email Address</label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="Enter your email address"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   autoComplete="email"
//                 />
//                 {errors.email && <small className="error">{errors.email}</small>}
//               </div>

//               <div className="input-group">
//                 <label htmlFor="password">Password</label>
//                 <input
//                   id="password"
//                   name="password"
//                   type="password"
//                   placeholder="Enter your password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   autoComplete="current-password"
//                 />
//                 {errors.password && (
//                   <small className="error">{errors.password}</small>
//                 )}
//               </div>

//               <button type="submit" className="login-btn">
//                 Log In
//               </button>
//             </form>

//             <div className="footer-text">
//               Don’t have an account?{" "}
//               <span className="signup-link" onClick={() => navigate("/signup")}>
//                 Sign Up
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




// return (
//   <>
//     {/* Animated background sits behind everything */}
//     <div className="animated-bg">
//       <div className="gradient-layer"></div>
//       <div className="wave"></div>
//       <div className="wave wave2"></div>
//       <div className="wave wave3"></div>
//     </div>

//     {/* Foreground content */}
//     <div className="login-container">
//       <div className="left-section">
//         <h1>Welcome Back</h1>
//         <p>Log in to continue your journey of innovation and success.</p>
//       </div>

//       <div className="right-section">
//         <div className="login-box">
//           <div className="image1">
//             <img src={logo} alt="Logo" className="stackly-logo" />
//           </div>

//           <form onSubmit={handleSubmit}>
//             <div className="input-group">
//               <label htmlFor="email">Email Address</label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 placeholder="Enter your email address"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 autoComplete="email"
//               />
//               {errors.email && <small className="error">{errors.email}</small>}
//             </div>

//             <div className="input-group">
//               <label htmlFor="password">Password</label>
//               <input
//                 id="password"
//                 name="password"
//                 type="password"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 autoComplete="current-password"
//               />
//               {errors.password && (
//                 <small className="error">{errors.password}</small>
//               )}
//             </div>

//             <button type="submit" className="login-btn">
//               Log In
//             </button>
//           </form>

//           <div className="footer-text">
//             Don’t have an account?{" "}
//             <span className="signup-link" onClick={() => navigate("/signup")}>
//               Sign Up
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   </>
// );
// }



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Login.css";
// import logo from "../assets/react.svg";

// export default function LoginPage() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [errors, setErrors] = useState({ email: "", password: "" });
//   const [loginError, setLoginError] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Reset errors
//     setErrors({ email: "", password: "" });
//     setLoginError("");

//     let hasError = false;
//     const newErrors = {};

//     // Validation
//     if (!email.trim()) {
//       newErrors.email = "Email is required";
//       hasError = true;
//     }

//     if (!password.trim()) {
//       newErrors.password = "Password is required";
//       hasError = true;
//     }

//     if (hasError) {
//       setErrors(newErrors);
//       return;
//     }

//     // ✅ Dummy credentials
//     const validEmail = "test@example.com";
//     const validPassword = "123456";

//     if (email === validEmail && password === validPassword) {
//       alert("✅ Login successful!");
//       setLoginError("");
//       // navigate("/dashboard");
//     } else {
//       // ❌ Invalid credentials
//       setLoginError("Invalid email or password ❌");
//       setEmail("");
//       setPassword("");
//     }
//   };

//   // 🟢 When user starts typing again, remove invalid login message
//   const handleInputChange = (setter, value) => {
//     setter(value);
//     if (loginError) setLoginError("");
//   };

//   return (
//     <>
//       {/* Background */}
//       <div className="animated-bg">
//         <div className="gradient-layer"></div>
//         <div className="wave"></div>
//         <div className="wave wave2"></div>
//         <div className="wave wave3"></div>
//       </div>

//       {/* Main Container */}
//       <div className="login-container">
//         <div className="left-section">
//           <h1>Welcome Back</h1>
//           <p>Log in to continue your journey of innovation and success.</p>
//         </div>

//         <div className="right-section">
//           <div className="login-box">
//             <div className="image1">
//               <img src={logo} alt="Logo" className="stackly-logo" />
//             </div>

//             {/* 🔴 Invalid login message */}
//             {loginError && <div className="login-error">{loginError}</div>}

//             <form onSubmit={handleSubmit}>
//               <div className="input-group">
//                 <label htmlFor="email">Email Address</label>
//                 <input
//                   id="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => handleInputChange(setEmail, e.target.value)}
//                   autoComplete="email"
//                 />
//                 {errors.email && <small className="error">{errors.email}</small>}
//               </div>

//               <div className="input-group">
//                 <label htmlFor="password">Password</label>
//                 <input
//                   id="password"
//                   type="password"
//                   placeholder="Enter your password"
//                   value={password}
//                   onChange={(e) =>
//                     handleInputChange(setPassword, e.target.value)
//                   }
//                   autoComplete="current-password"
//                 />
//                 {errors.password && (
//                   <small className="error">{errors.password}</small>
//                 )}
//               </div>

//               <button type="submit" className="login-btn">
//                 Log In
//               </button>
//             </form>

//             <div className="footer-text">
//               Don’t have an account?{" "}
//               <span className="signup-link" onClick={() => navigate("/signup")}>
//                 Sign Up
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../assets/logo.png";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setErrors({ email: "", password: "" });
    setLoginError("");

    let hasError = false;
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
      hasError = true;
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    const validEmail = "test@example.com";
    const validPassword = "123456";

    if (email === validEmail && password === validPassword) {
      alert("✅ Login successful!");
      setLoginError("");
      // navigate("/dashboard");
    } else {
      setLoginError("Invalid email or password ❌");
      setEmail("");
      setPassword("");
    }
  };

  const handleInputChange = (setter, value) => {
    setter(value);
    if (loginError) setLoginError("");
  };

  return (
    <>
      <div className="animated-bg">
        <div className="gradient-layer"></div>
        <div className="wave"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>
      </div>

      <div className="login-container">
        <div className="left-section">
          <h1>Welcome Back</h1>
          <p>Log in to continue your journey of innovation and success.</p>
        </div>

        <div className="right-section">
          <div className="login-box">
            <div className="image1">
              <img src={logo} alt="Logo" className="stackly-logo" />
            </div>

            {loginError && <div className="login-error">{loginError}</div>}

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => handleInputChange(setEmail, e.target.value)}
                  autoComplete="email"
                />
                {errors.email && <small className="error">{errors.email}</small>}
              </div>

              <div className="input-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    handleInputChange(setPassword, e.target.value)
                  }
                  autoComplete="current-password"
                />
                {errors.password && (
                  <small className="error">{errors.password}</small>
                )}
              </div>

              {/* ✅ Forgot Password link */}
              <div className="forgot-link">
                <span onClick={() => navigate("/forgot-password")}>
                  Forgot Password?
                </span>
              </div>

              <button type="submit" className="login-btn">
                Log In
              </button>
            </form>

            <div className="footer-text">
              Don’t have an account?{" "}
              <span className="signup-link" onClick={() => navigate("/signup")}>
                Sign Up
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
