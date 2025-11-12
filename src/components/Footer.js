// import React from 'react';
// import './Footer.css';

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <p>&copy; {new Date().getFullYear()} EventHub. All rights reserved.</p>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <>
		<footer class="footer-area black-bg-color">
			<div class="container">
				<div class="row align-items-center justify-content-center">
					<div class="col-lg-3 col-sm-6">
						<div class="single-footer-widget bg-f9f5f1">
							<a href="index.html" class="logo">
								<img src="assets/images/white-logo.png" alt="Image"></img>
							</a>

							<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero voluptas animi, minima velit corrupti fugit! Tenetur animi suscipit, reiciendis ad consectetur fugit</p>

							<ul class="social-icon">
								<li>
									<span>Follow us:</span>
								</li>
								<li>
									<a href="https://www.facebook.com/" target="_blank">
										<i class="ri-facebook-fill"></i>
									</a>
								</li>
								<li>
									<a href="https://www.instagram.com/" target="_blank">
										<i class="ri-instagram-line"></i>
									</a>
								</li>
								<li>
									<a href="https://www.linkedin.com/" target="_blank">
										<i class="ri-linkedin-fill"></i>
									</a>
								</li>
								<li>
									<a href="https://twitter.com/" target="_blank">
										<i class="ri-twitter-fill"></i>
									</a>
								</li>
							</ul>
						</div>
					</div>

					<div class="col-lg-3 col-sm-6">
						<div class="single-footer-widget">
							<h3>Useful link</h3>

							<ul class="import-link">
								<li>
									<a href="#">Application</a>
								</li>
								<li>
									<a href="#">FAQ</a>
								</li>
								<li>
									<a href="#">Alumni</a>
								</li>
								<li>
									<a href="#">Terms & conditions</a>
								</li>
								<li>
									<a href="#">Privacy policy</a>
								</li>
							</ul>
						</div>
					</div>

					<div class="col-lg-3 col-sm-6">
						<div class="single-footer-widget">
							<h3>Study</h3>

							<ul class="import-link">
								<li>
									<a href="#">Find a course</a>
								</li>
								<li>
									<a href="#">Admissions</a>
								</li>
								<li>
									<a href="#">Scholarships</a>
								</li>
								<li>
									<a href="#">Study on campus</a>
								</li>
								<li>
									<a href="#">Fees and costs</a>
								</li>
							</ul>
						</div>
					</div>

					<div class="col-lg-3 col-sm-6">
						<div class="single-footer-widget">
							<h3>Inquiries</h3>

							<ul class="address">
								<li class="location">
									<i class="ri-map-pin-line"></i>
									<span>Address</span>
									235 Hoàng Quốc việt, Cầu Giấy, Hà Nội
								</li>
								<li>
									<i class="ri-mail-line"></i>
									<span>Email</span>
									<a href="#"><span class="__cf_email__" data-cfemail="d5bcbbb3ba95a0bbb6bafbb6bab8">truongduchieu@gmail.com</span></a>
								</li>
								<li>
									<i class="ri-phone-line"></i>
									<span>Phone</span>
									<a href="tel:15143125678">0378 456 371</a>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
		</footer>

		<div class="copy-right-area">
			<div class="container">
				<p>© Unco is Proudly Owned by <a href="https://envytheme.com/" target="_blank">EnvyTheme</a></p>
			</div>
		</div>
    </>
  );
};

export default Footer;
