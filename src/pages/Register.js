// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import './Register.css';

// const Register = ({ onRegister }) => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//   });
//   const [error, setError] = useState('');

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post('/api/auth/register', formData);
//       localStorage.setItem('token', response.data.token);
//       onRegister(response.data.user);
//       navigate('/');
//     } catch (error) {
//       setError(error.response?.data?.message || 'An error occurred');
//     }
//   };

//   return (
//     <div classNameName="register-container">
//       <div classNameName="register-form">
//         <h2>Register for EventHub</h2>
//         {error && <div classNameName="error-message">{error}</div>}
//         <form onSubmit={handleSubmit}>
//           <div classNameName="form-group">
//             <label>Username</label>
//             <input
//               type="text"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div classNameName="form-group">
//             <label>Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div classNameName="form-group">
//             <label>Password</label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <button type="submit">Register</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Register;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Register.css';

const Register = ({ onRegister }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/auth/register', formData);
      localStorage.setItem('token', response.data.token);
      onRegister(response.data.user);
      navigate('/');
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred');
    }
  };

  return (
    <>
      <div className="page-title-area bg-25">
        <div className="container">
          <div className="page-title-content">
            <h2>Register</h2>

            <ul>
              <li>
                <a href="/events">
                  Home
                </a>
              </li>

              <li className="active">Register</li>
            </ul>
          </div>
        </div>
      </div>

      <section className="user-area ptb-100">
        <div className="container">
          <div className="user-form-content max-width-600">
            {error && <div className="error-message">{error}</div>}
            <form className="user-form" onSubmit={handleSubmit}>
              <h3>Create an account</h3>

              <div className="row">
                <div className="col-12">
                  <div className="form-group">
                    <label>Name</label>
                    <input className="form-control" 
                    type="text" 
                    name="username" 
                    value={formData.username} 
                    onChange={handleChange} 
                    required/>
                  </div>
                </div>

                <div className="col-12">
                  <div className="form-group">
                    <label>Email</label>
                    <input className="form-control" 
                    type="email" 
                    name="email"
                    value={formData.email} 
                    onChange={handleChange} 
                    required/>
                  </div>
                </div>

                <div className="col-12">
                  <div className="form-group">
                    <label>Password</label>
                    <input className="form-control" 
                    type="password" 
                    name="password"
                    value={formData.password} 
                    onChange={handleChange} 
                    required/>
                  </div>
                </div>

                <div className="col-12">
                  <div className="login-action">
                    <span className="log-rem">
                      <input id="remember-2" type="checkbox"></input>
                      <label>Show password</label>
                    </span>
                  </div>
                </div>

                <div className="col-12">
                  <button className="default-btn register" type="submit">
                    Register now
                  </button>
                </div>

                <div className="col-12">
                  <span className="or">Or</span>
                </div>

                <div className="col-lg-6 col-md-6">
                  <a href="#" className="or-login">
                    <i className="ri-facebook-fill"></i>
                    Login with facebook
                  </a>
                </div>

                <div className="col-lg-6 col-md-6">
                  <a href="#" className="or-login google">
                    <i className="ri-google-fill"></i>
                    Login with google
                  </a>
                </div>

                <div className="col-12">
                  <p className="create">Already have an account? <a href="/login">Log in</a></p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Register;