// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// // import "./Signup.css";
// import "./Signup.css";
// import logo from "../assets/react.svg";
// import { Eye, EyeOff } from "lucide-react";

// export default function SignUp() {
//     console.log("hello")
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);

//   const validate = () => {
//     const newErrors = {};
//     if (!form.name.trim()) newErrors.name = "Name is required";
//     if (!/^\d{10}$/.test(form.phone)) newErrors.phone = "Enter a valid 10-digit number";
//     if (!form.email.includes("@")) newErrors.email = "Enter a valid email";
//     if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
//     return newErrors;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const validation = validate();
//     setErrors(validation);
//     if (Object.keys(validation).length === 0) {
//       alert("✅ Signup successful!");
//       navigate("/login");
//     }
//   };

//   return (
//     <div className="animated-bg">
//       <div className="gradient-layer"></div>
//       <div className="wave"></div>
//       <div className="wave wave2"></div>
//       <div className="wave wave3"></div>

//       <div className="signup-container">
//         <div className="left-section">
//           <h1>Create an Account</h1>
//           <p>Turn ideas into action—stay organized, stay ahead.</p>
//         </div>

//         <div className="right-section">
//           <div className="signup-box">
//             <div className="image1">
//               <img src={logo} alt="Stackly Logo" className="stackly-logo" />
//             </div>

//             <form onSubmit={handleSubmit}>
//               <div className="input-group">
//                 <label>Name</label>
//                 <input
//                   type="text"
//                   placeholder="Enter your name"
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                 />
//                 {errors.name && <small className="error">{errors.name}</small>}
//               </div>

//               <div className="input-group">
//                 <label>Phone Number</label>
//                 <input
//                   type="tel"
//                   placeholder="Enter your phone number"
//                   value={form.phone}
//                   onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                 />
//                 {errors.phone && <small className="error">{errors.phone}</small>}
//               </div>

//               <div className="input-group">
//                 <label>Email Address</label>
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   value={form.email}
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                 />
//                 {errors.email && <small className="error">{errors.email}</small>}
//               </div>

//               <div className="input-group password-field">
//                 <label>Password</label>
//                 <div className="password-container">
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Create password"
//                     value={form.password}
//                     onChange={(e) => setForm({ ...form, password: e.target.value })}
//                   />
//                   <button
//                     type="button"
//                     className="eye-btn"
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                   </button>
//                 </div>
//                 {errors.password && <small className="error">{errors.password}</small>}
//               </div>

//               <div className="footer-text">
//                 Already have an account?{" "}
//                 <span className="login-link" onClick={() => navigate("/login")}>
//                   Log In
//                 </span>
//               </div>

//               <button type="submit" className="signup-btn">
//                 Sign Up
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Signup.css";
// import logo from "../assets/react.svg";
// import { Eye, EyeOff } from "lucide-react";

// export default function Signup() {
//   console.log("Signup mounted");
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     password: "",
//   });
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);

//   const validate = () => {
//     const newErrors = {};
//     if (!form.name.trim()) newErrors.name = "Name is required";
//     if (!form.phone.trim() || !/^\d{10}$/.test(form.phone))
//       newErrors.phone = "Enter a valid 10-digit number";
//     if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
//       newErrors.email = "Enter a valid email";
//     if (!form.password || form.password.length < 6)
//       newErrors.password = "Password must be at least 6 characters";
//     return newErrors;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("handleSubmit fired", form);
//     const validation = validate();
//     setErrors(validation);
//     if (Object.keys(validation).length === 0) {
//       alert("✅ Signup successful!");
//       setForm({ name: "", phone: "", email: "", password: "" });
//       navigate("/login");
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((p) => ({ ...p, [name]: value }));
//     if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
//   };

//   return (
//     <>
//       {/* Background kept as a sibling (BEHIND) the form */}
//       <div className="animated-bg" aria-hidden="true">
//         <div className="gradient-layer"></div>
//         <div className="wave"></div>
//         <div className="wave wave2"></div>
//         <div className="wave wave3"></div>
//       </div>

//       {/* Signup content */}
//       <div className="signup-container">
//         <div className="left-section">
//           <h1>Create an Account</h1>
//           <p>Turn ideas into action — stay organized, stay ahead.</p>
//         </div>

//         <div className="right-section">
//           <div className="signup-box">
//             <div className="image1">
//               {/* if logo fails, shows nothing - safe */}
//               <img src={logo} alt="Logo" className="stackly-logo" />
//             </div>

//             <form onSubmit={handleSubmit} autoComplete="on">
//               <div className="input-group">
//                 <label htmlFor="name">Full Name</label>
//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   placeholder="Enter your name"
//                   value={form.name}
//                   onChange={handleChange}
//                   autoComplete="name"
//                 />
//                 {errors.name && <small className="error">{errors.name}</small>}
//               </div>

//               <div className="input-group">
//                 <label htmlFor="phone">Phone Number</label>
//                 <input
//                   id="phone"
//                   name="phone"
//                   type="tel"
//                   placeholder="Enter your phone number"
//                   value={form.phone}
//                   onChange={handleChange}
//                   autoComplete="tel"
//                 />
//                 {errors.phone && <small className="error">{errors.phone}</small>}
//               </div>

//               <div className="input-group">
//                 <label htmlFor="email">Email Address</label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={form.email}
//                   onChange={handleChange}
//                   autoComplete="email"
//                 />
//                 {errors.email && <small className="error">{errors.email}</small>}
//               </div>

//               <div className="input-group">
//                 <label htmlFor="password">Password</label>
//                 <div className="password-container">
//                   <input
//                     id="password"
//                     name="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Create password"
//                     value={form.password}
//                     onChange={handleChange}
//                     autoComplete="new-password"
//                   />
//                   <button
//                     type="button"
//                     className="eye-btn"
//                     onClick={() => setShowPassword((s) => !s)}
//                     aria-label={showPassword ? "Hide password" : "Show password"}
//                   >
//                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                   </button>
//                 </div>
//                 {errors.password && <small className="error">{errors.password}</small>}
//               </div>

//               <div className="footer-text">
//                 Already have an account?{" "}
//                 <span className="login-link" onClick={() => navigate("/login")}>
//                   Log In
//                 </span>
//               </div>

//               <button type="submit" className="signup-btn">
//                 Sign Up
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }







// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Signup.css";
// import logo from "../assets/react.svg";
// import { Eye, EyeOff } from "lucide-react";

// export default function Signup() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     password: "",
//   });
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);

//   const validate = () => {
//     const newErrors = {};
//     if (!form.name.trim()) newErrors.name = "Name is required";
//     if (!form.phone.trim() || !/^\d{10}$/.test(form.phone))
//       newErrors.phone = "Enter a valid 10-digit number";
//     if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
//       newErrors.email = "Enter a valid email";
//     if (!form.password || form.password.length < 6)
//       newErrors.password = "Password must be at least 6 characters";
//     return newErrors;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const validation = validate();
//     setErrors(validation);
//     if (Object.keys(validation).length === 0) {
//       alert("✅ Signup successful!");
//       setForm({ name: "", phone: "", email: "", password: "" });
//       navigate("/login");
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//     if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
//   };

//   return (
//     <>
//       {/* 🔹 Animated Background */}
//       <div className="animated-bg" aria-hidden="true">
//         <div className="gradient-layer"></div>
//         <div className="wave"></div>
//         <div className="wave wave2"></div>
//         <div className="wave wave3"></div>
//       </div>

//       {/* 🔹 Signup Form */}
//       <div className="signup-container">
//         <div className="left-section">
//           <h1>Create an Account</h1>
//           <p>Turn ideas into action — stay organized, stay ahead.</p>
//         </div>

//         <div className="right-section">
//           <div className="signup-box">
//             <div className="image1">
//               <img src={logo} alt="Logo" className="stackly-logo" />
//             </div>

//             <form onSubmit={handleSubmit} autoComplete="on">
//               <div className="input-group">
//                 <label htmlFor="name">Full Name</label>
//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   placeholder="Enter your name"
//                   value={form.name}
//                   onChange={handleChange}
//                 />
//                 {errors.name && <small className="error">{errors.name}</small>}
//               </div>

//               <div className="input-group">
//                 <label htmlFor="phone">Phone Number</label>
//                 <input
//                   id="phone"
//                   name="phone"
//                   type="tel"
//                   placeholder="Enter your phone number"
//                   value={form.phone}
//                   onChange={handleChange}
//                 />
//                 {errors.phone && <small className="error">{errors.phone}</small>}
//               </div>

//               <div className="input-group">
//                 <label htmlFor="email">Email Address</label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={form.email}
//                   onChange={handleChange}
//                 />
//                 {errors.email && <small className="error">{errors.email}</small>}
//               </div>

//               <div className="input-group">
//                 <label htmlFor="password">Password</label>
//                 <div className="password-container">
//                   <input
//                     id="password"
//                     name="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Create password"
//                     value={form.password}
//                     onChange={handleChange}
//                   />
//                   <button
//                     type="button"
//                     className="eye-btn"
//                     onClick={() => setShowPassword((s) => !s)}
//                   >
//                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                   </button>
//                 </div>
//                 {errors.password && <small className="error">{errors.password}</small>}

//                 <p
//                   className="forgot-password"
//                   onClick={() => navigate("/forgot-password")}
//                 >
//                   Forgot Password?
//                 </p>
//               </div>

//               <button type="submit" className="signup-btn">
//                 Sign Up
//               </button>

//               <div className="footer-text">
//                 Already have an account?{" "}
//                 <span
//                   className="login-link"
//                   onClick={() => navigate("/login")}
//                 >
//                   Log In
//                 </span>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }








// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Signup.css";
// import logo from "../assets/react.svg";
// import { Eye, EyeOff } from "lucide-react";
// import emailjs from "emailjs-com";

// export default function Signup() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     password: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [otpSent, setOtpSent] = useState(false);
//   const [generatedOtp, setGeneratedOtp] = useState("");
//   const [userOtp, setUserOtp] = useState("");
//   const [isVerified, setIsVerified] = useState(false);

//   // 🧾 your EmailJS credentials
//   const SERVICE_ID = "service_xxxxxxx"; // <-- replace with your EmailJS service ID
//   const TEMPLATE_ID = "template_xxxxxxx"; // <-- replace with your template ID
//   const PUBLIC_KEY = "xxxxxxxxxxxxxxxxx"; // <-- replace with your public key

//   const validate = () => {
//     const newErrors = {};
//     if (!form.name.trim()) newErrors.name = "Name is required";
//     if (!form.phone.trim() || !/^\d{10}$/.test(form.phone))
//       newErrors.phone = "Enter valid 10-digit number";
//     if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
//       newErrors.email = "Enter valid email";


//     // if (!form.password || form.password.length < 8)
//     //   newErrors.password = "Password must be at least 8 characters including 1 UpperCase and special character";
   
   
   
//    // 🔐 Strong password rule
//     const passwordRegex =
//       /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?{}[\]~]).{8,}$/;

//     if (!form.password)
//       newErrors.password = "Password is required";
//     else if (!passwordRegex.test(form.password))
//       newErrors.password =
//         "Password must be at least 8 characters, include 1 uppercase, 1 number, and 1 special character";

   
   
//     return newErrors;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//     if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const validation = validate();
//     setErrors(validation);
//     if (Object.keys(validation).length === 0) {
//       // generate OTP
//       const otp = Math.floor(100000 + Math.random() * 900000).toString();
//       setGeneratedOtp(otp);

//       // send email using EmailJS
//       const params = {
//         to_email: form.email,
//         otp: otp,
//         name: form.name,
//       };

//       try {
//         await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, PUBLIC_KEY);
//         setOtpSent(true);
//         alert(`📩 OTP sent to ${form.email}. Please check your inbox.`);
//       } catch (error) {
//         console.error("Email send error:", error);
//         alert("❌ Failed to send OTP. Check your EmailJS settings.");
//       }
//     }
//   };

//   const handleVerifyOtp = () => {
//     if (userOtp === generatedOtp) {
//       setIsVerified(true);
//       alert("✅ Email verified successfully! Account created.");
//       setForm({ name: "", phone: "", email: "", password: "" });
//       setUserOtp("");
//       setOtpSent(false);
//       setGeneratedOtp("");
//       navigate("/login");
//     } else {
//       alert("❌ Invalid OTP, please try again.");
//     }
//   };

//   return (
//     <>
//       {/* background */}
//       <div className="animated-bg" aria-hidden="true">
//         <div className="gradient-layer"></div>
//         <div className="wave"></div>
//         <div className="wave wave2"></div>
//         <div className="wave wave3"></div>
//       </div>

//       <div className="signup-container">
//         <div className="left-section">
//           <h1>Create an Account</h1>
//           <p>Stay organized, stay ahead.</p>
//         </div>

//         <div className="right-section">
//           <div className="signup-box">
//             <div className="image1">
//               <img src={logo} alt="Logo" className="stackly-logo" />
//             </div>

//             {!otpSent ? (
//               <form onSubmit={handleSubmit}>
//                 <div className="input-group">
//                   <label htmlFor="name">Full Name</label>
//                   <input
//                     id="name"
//                     name="name"
//                     type="text"
//                     placeholder="Enter your name"
//                     value={form.name}
//                     onChange={handleChange}
//                   />
//                   {errors.name && <small className="error">{errors.name}</small>}
//                 </div>

//                 <div className="input-group">
//                   <label htmlFor="phone">Phone Number</label>
//                   <input
//                     id="phone"
//                     name="phone"
//                     type="tel"
//                     placeholder="Enter your phone number"
//                     value={form.phone}
//                     onChange={handleChange}
//                   />
//                   {errors.phone && <small className="error">{errors.phone}</small>}
//                 </div>

//                 <div className="input-group">
//                   <label htmlFor="email">Email Address</label>
//                   <input
//                     id="email"
//                     name="email"
//                     type="email"
//                     placeholder="Enter your email"
//                     value={form.email}
//                     onChange={handleChange}
//                   />
//                   {errors.email && <small className="error">{errors.email}</small>}
//                 </div>

//                 <div className="input-group">
//                   <label htmlFor="password">Password</label>
//                   <div className="password-container">
//                     <input
//                       id="password"
//                       name="password"
//                       type={showPassword ? "text" : "password"}
//                       placeholder="Create password"
//                       value={form.password}
//                       onChange={handleChange}
//                     />
//                     <button
//                       type="button"
//                       className="eye-btn"
//                       onClick={() => setShowPassword((s) => !s)}
//                     >
//                       {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                     </button>
//                   </div>
//                   {errors.password && <small className="error">{errors.password}</small>}
//                 </div>

//                 <button type="submit" className="signup-btn">
//                   Sign Up
//                 </button>
//               </form>
//             ) : (
//               <div className="otp-verification">
//                 <h3>Email Verification</h3>
//                 <p>Enter the OTP sent to <b>{form.email}</b></p>
//                 <input
//                   type="text"
//                   placeholder="Enter OTP"
//                   value={userOtp}
//                   onChange={(e) => setUserOtp(e.target.value)}
//                   className="otp-input"
//                 />
//                 <button
//                   type="button"
//                   className="verify-code-btn"
//                   onClick={handleVerifyOtp}
//                 >
//                   Verify OTP
//                 </button>
//               </div>
//             )}

//             <div className="footer-text">
//               Already have an account?{" "}
//               <span className="login-link" onClick={() => navigate("/login")}>
//                 Log In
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
import "./Signup.css";
import logo from "../assets/logo.png";
import { Eye, EyeOff } from "lucide-react";
import emailjs from "emailjs-com";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    country: "+91",
    phone: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [userOtp, setUserOtp] = useState("");

  // Replace these with your EmailJS keys
  const SERVICE_ID = "service_xxxxxxx";
  const TEMPLATE_ID = "template_xxxxxxx";
  const PUBLIC_KEY = "xxxxxxxxxxxxxxxxx";

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone))
      newErrors.phone = "Enter valid 10-digit number";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Enter valid email";

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?{}[\]~]).{8,}$/;
    if (!form.password)
      newErrors.password = "Password is required";
    else if (!passwordRegex.test(form.password))
      newErrors.password =
        "At least 8 chars, 1 uppercase, 1 number & 1 special char";

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);

      const params = { to_email: form.email, otp: otp, name: form.name };

      try {
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, PUBLIC_KEY);
        setOtpSent(true);
        alert(`📩 OTP sent to ${form.email}`);
      } catch (error) {
        console.error("Email send error:", error);
        alert("❌ Failed to send OTP. Check your EmailJS settings.");
      }
    }
  };

  const handleVerifyOtp = () => {
    if (userOtp === generatedOtp) {
      alert("✅ Email verified! Account created.");
      setForm({ name: "", phone: "", email: "", password: "" });
      setUserOtp("");
      setOtpSent(false);
      navigate("/login");
    } else {
      alert("❌ Invalid OTP, please try again.");
    }
  };

  return (
    <>
      <div className="animated-bg" aria-hidden="true">
        <div className="gradient-layer"></div>
        <div className="wave"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>
      </div>

      <div className="signup-container">
        <div className="left-section">
          <h1>Create an Account</h1>
          <p>Turn ideas into action-stay organized,stay ahead</p>
        </div>

        <div className="right-section">
          <div className="signup-box">
            <div className="image1">
              <img src={logo} alt="Logo" className="stackly-logo" />
            </div>

            {!otpSent ? (
              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                  />
                  {errors.name && <small className="error">{errors.name}</small>}
                </div>

                <div className="input-group">
                  <label htmlFor="phone">Phone Number</label>
                  <div className="phone-container">
                    <select
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                    >
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+61">🇦🇺 +61</option>
                    </select>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.phone && <small className="error">{errors.phone}</small>}
                </div>

                <div className="input-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && <small className="error">{errors.email}</small>}
                </div>

                <div className="input-group">
                  <label htmlFor="password">Password</label>
                  <div className="password-container">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create password"
                      value={form.password}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      className="eye-btn"
                      onClick={() => setShowPassword((s) => !s)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.password && (
                    <small className="error">{errors.password}</small>
                  )}
                </div>

                <button type="submit" className="signup-btn">
                  Sign Up
                </button>
              </form>
            ) : (
              <div className="otp-verification">
                <h3>Email Verification</h3>
                <p>Enter the OTP sent to <b>{form.email}</b></p>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={userOtp}
                  onChange={(e) => setUserOtp(e.target.value)}
                  className="otp-input"
                />
                <button
                  type="button"
                  className="verify-code-btn"
                  onClick={handleVerifyOtp}
                >
                  Send OTP
                </button>
              </div>
            )}

            <div className="footer-text">
              Already have an account?{" "}
              <span className="login-link" onClick={() => navigate("/")}>
                Log In
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
