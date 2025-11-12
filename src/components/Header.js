// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import './Header.css';

// const Header = ({ user, onLogout }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <header className="header">
//       <div className="logo">
//         <Link to="/">EventHub</Link>
//       </div>
//       <nav className={`nav ${isOpen ? 'active' : ''}`}>
//         <Link to="/events">Events</Link>
//         {user ? (
//           <>
//             {user.role === 'organizer' && (
//               <Link to="/organizer/dashboard">Organizer Dashboard</Link>
//             )}
//             {user.role === 'admin' && (
//               <Link to="/admin/dashboard">Admin Dashboard</Link>
//             )}
//             <Link to="/profile">Profile</Link>
//             <button onClick={onLogout}>Logout</button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register">Register</Link>
//           </>
//         )}
//       </nav>
//       <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
//         <span></span>
//         <span></span>
//         <span></span>
//       </div>
//     </header>
//   );
// };

// export default Header;


import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header class="header-area">
        <div class="top-header">
          <div class="container">
            <div class="row align-items-center">
              <div class="col-lg-6 col-sm-6">
                <ul class="header-left-content">
                  <li>
                    <a href="tel:15143125678">
                      <i class="ri-phone-fill"></i>
                      0378 456 371
                    </a>
                  </li>
                </ul>
              </div>

              <div class="col-lg-6 col-sm-6">
                <div class="header-right-content">
                  <div class="languages-switcher">
                    <i class="ri-global-line"></i>
                    <select>
                      <option value="1">English</option>
                      <option value="2">Tiếng Việt</option>
                      <option value="3">Deutsch</option>
                      <option value="4">Português</option>
                      <option value="5">简体中文</option>
                    </select>
                  </div>

                  <div class="my-account">
                    <a href="/login">
                      <i class="ri-user-fill"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="navbar-area">
          <div class="mobile-responsive-nav">
            <div class="container">
              <div class="mobile-responsive-menu">
                <div class="logo">
                  <a href="#">
                    <img src="assets/images/logo.png" alt="logo"></img>
                  </a>
                </div>

                <div class="others-options-for-mobile-devices">
                  <ul>
                    <li>
                      <a href="C" class="default-btn">
                        Application Form
                      </a>
                    </li>
                    <li>
                      <button type="button" class="search-btn" data-bs-toggle="modal"
                        data-bs-target="#exampleModalsrc">
                        <i class="ri-search-line"></i>
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="desktop-nav">
            <div class="container">
              <nav class="navbar navbar-expand-md navbar-light">
                <a class="navbar-brand" href="#">
                  <img src="assets/images/logo.png" alt="logo"></img>
                </a>

                <div class="collapse navbar-collapse mean-menu" id="navbarSupportedContent">
                  <ul class="navbar-nav m-auto">
                    <li class="nav-item">
                      <a href="#" class="nav-link active">
                        Home
                        <i class="ri-arrow-down-s-line"></i>
                      </a>

                      <ul class="dropdown-menu">
                        <li class="nav-item">
                          <a href="#" class="nav-link active">Home one</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Home two</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Home three</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Home Four</a>
                        </li>
                      </ul>
                    </li>

                    <li class="nav-item">
                      <a href="#" class="nav-link">
                        Courses
                        <i class="ri-arrow-down-s-line"></i>
                      </a>

                      <ul class="dropdown-menu">
                        <li class="nav-item">
                          <a href="#" class="nav-link">Courses</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Tuition fees</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Courses details</a>
                        </li>
                      </ul>
                    </li>

                    <li class="nav-item">
                      <a href="#" class="nav-link">
                        Pages
                        <i class="ri-arrow-down-s-line"></i>
                      </a>

                      <ul class="dropdown-menu">
                        <li class="nav-item">
                          <a href="#" class="nav-link">About</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Application form</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Our professors</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">
                            Campus
                            <i class="ri-arrow-down-s-line"></i>
                          </a>

                          <ul class="dropdown-menu">
                            <li class="nav-item">
                              <a href="#" class="nav-link">Campus
                                information</a>
                            </li>
                            <li class="nav-item">
                              <a href="#" class="nav-link">Campus
                                experience</a>
                            </li>
                            <li class="nav-item">
                              <a href="#" class="nav-link">Alumni</a>
                            </li>
                            <li class="nav-item">
                              <a href="#" class="nav-link">Study online</a>
                            </li>
                            <li class="nav-item">
                              <a href="#" class="nav-link">Admissions</a>
                            </li>
                          </ul>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">FAQ</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Gallery</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">
                            User
                            <i class="ri-arrow-down-s-line"></i>
                          </a>

                          <ul class="dropdown-menu">
                            <li class="nav-item">
                              <a href="#" class="nav-link">My account</a>
                            </li>
                            <li class="nav-item">
                              <a href="#" class="nav-link">Log in</a>
                            </li>
                            <li class="nav-item">
                              <a href="#" class="nav-link">Register</a>
                            </li>
                          </ul>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Privacy policy</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Terms & conditions</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Coming soon</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">404 Page</a>
                        </li>
                      </ul>
                    </li>

                    <li class="nav-item">
                      <a href="#" class="nav-link">
                        Events
                        <i class="ri-arrow-down-s-line"></i>
                      </a>

                      <ul class="dropdown-menu">
                        <li class="nav-item">
                          <a href="#" class="nav-link">Events</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Event details</a>
                        </li>
                      </ul>
                    </li>

                    <li class="nav-item">
                      <a href="#" class="nav-link">
                        Shop
                        <i class="ri-arrow-down-s-line"></i>
                      </a>

                      <ul class="dropdown-menu">
                        <li class="nav-item">
                          <a href="#" class="nav-link">Products</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Cart</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Wishlist</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Checkout</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Product details</a>
                        </li>
                      </ul>
                    </li>

                    <li class="nav-item">
                      <a href="#" class="nav-link">
                        Blog
                        <i class="ri-arrow-down-s-line"></i>
                      </a>

                      <ul class="dropdown-menu">
                        <li class="nav-item">
                          <a href="#" class="nav-link">Blog</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Blog left sidebar</a>
                        </li>
                        <li class="nav-item">
                          <a href="#" class="nav-link">Blog details</a>
                        </li>
                      </ul>
                    </li>

                    <li class="nav-item">
                      <a href="#" class="nav-link">Contact</a>
                    </li>
                  </ul>

                  <div class="others-options">
                    <ul>
                      <li>
                        <a href="#" class="default-btn">
                          Application form
                        </a>
                      </li>
                      <li>
                        <button type="button" class="search-btn" data-bs-toggle="modal"
                          data-bs-target="#exampleModalsrc">
                          <i class="ri-search-line"></i>
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;