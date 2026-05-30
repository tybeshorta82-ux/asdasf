import React, { useState } from 'react';
import Confetti from 'react-confetti';

export default function SignUpForm() {
  // ფორმის ველების სთეითი
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  // შეცდომების სთეითი
  const [errors, setErrors] = useState({});
  // კონფეტის ჩვენების სთეითი
  const [showConfetti, setShowConfetti] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // ბეჭდვისას შეცდომის ტექსტი რომ გაქრეს
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let tempErrors = {};

    // მარტივი ვალიდაცია
    if (!formData.firstName.trim()) tempErrors.firstName = 'First Name cannot be empty';
    if (!formData.lastName.trim()) tempErrors.lastName = 'Last Name cannot be empty';
    if (!formData.password.trim()) tempErrors.password = 'Password cannot be empty';
    
    // იმეილის ფორმატის შემოწმება
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email cannot be empty';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Looks like this is not an email';
    }

    setErrors(tempErrors);

    // თუ შეცდომა არ არის, ვუშვებთ კონფეტის!
    if (Object.keys(tempErrors).length === 0) {
      setShowConfetti(true);
      // 5 წამში გადავტვირთოთ ფორმა და გავაქროთ კონფეტი
      setTimeout(() => {
        setShowConfetti(false);
        setFormData({ firstName: '', lastName: '', email: '', password: '' });
      }, 5000);
    }
  };

  return (
    <div className="form-wrapper">
      {showConfetti && <Confetti numberOfPieces={200} recycle={false} />}
      
      {/* ზედა ლურჯი ბანერი */}
      <div className="promo-banner">
        <strong>Try it free 7 days</strong> then $20/mo. thereafter
      </div>

      {/* უშუალოდ ფორმა */}
      <form onSubmit={handleSubmit} className="signup-form">
        <div className="input-group">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            className={errors.firstName ? 'error-border' : ''}
          />
          {errors.firstName && <span className="error-msg">{errors.firstName}</span>}
        </div>

        <div className="input-group">
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            className={errors.lastName ? 'error-border' : ''}
          />
          {errors.lastName && <span className="error-msg">{errors.lastName}</span>}
        </div>

        <div className="input-group">
          <input
            type="text"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error-border' : ''}
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <div className="input-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? 'error-border' : ''}
          />
          {errors.password && <span className="error-msg">{errors.password}</span>}
        </div>

        <button type="submit" className="submit-btn">CLAIM YOUR FREE TRIAL</button>
        
        <p className="terms-text">
          By clicking the button, you are agreeing to our <span>Terms and Services</span>
        </p>
      </form>
    </div>
  );
}