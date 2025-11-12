// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import './Login.css';

// const Login = ({ onLogin }) => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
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
//       const response = await axios.post('/api/auth/login', formData);
//       localStorage.setItem('token', response.data.token);
//       onLogin(response.data.user);
//       navigate('/');
//     } catch (error) {
//       setError(error.response?.data?.message || 'An error occurred');
//     }
//   };

//   return (
//     <div classNameName="login-container">
//       <div classNameName="login-form">
//         <h2>Login to EventHub</h2>
//         {error && <div classNameName="error-message">{error}</div>}
//         <form onSubmit={handleSubmit}>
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
//           <button type="submit">Login</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = ({ onLogin }) => {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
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
			const response = await axios.post('/api/auth/login', formData);
			localStorage.setItem('token', response.data.token);
			onLogin(response.data.user);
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
					<h2>Log in</h2>

					<ul>
						<li>
							<a href="/events">
								Home 
							</a>
						</li>

						<li className="active">Log in</li>
					</ul>
				</div>
			</div>
		</div>

		<section className="user-area ptb-100">
			<div className="container">
			<div className="user-form-content max-width-600">
				{error && <div className="error-message">{error}</div>}
				<form className="user-form" onSubmit={handleSubmit}>
					<h3>Log in to your account</h3>

					<div className="row">
						<div className="col-12">
							<div className="form-group">
								<label>Email</label>
								<input className="form-control" 
								type="email" 
								name="email" 
								value={formData.email}
								onChange={handleChange}
								required />
							</div>
						</div>

						<div className="col-12">
							<div className="form-group">
								<label>Password</label>
								<input 
								className="form-control" 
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
									<label>Keep me logged in</label>
								</span>
								
								<span className="forgot-login">
									<a href="#">Forgot your password?</a>
								</span>
							</div>
						</div>

						<div className="col-12">
							<button className="default-btn" type="submit">
								Log in
							</button>
						</div>

						<div className="col-12">
							<p className="create">Don't have an account? <a href="/register">create</a></p>
						</div>
					</div>
				</form>
			</div>
			</div>
		</section>
		</>
	);
};

export default Login;