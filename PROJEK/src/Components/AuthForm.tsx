import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

interface UserData {
  email: string;
}

interface AuthFormProps {
  onLogin: (userData: UserData) => void;
}

const AuthForm = ({ onLogin }: AuthFormProps) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    
    // Check password strength
    let strength = 0;
    if (newPassword.length > 5) strength += 1;
    if (newPassword.match(/[a-z]/) && newPassword.match(/[A-Z]/)) strength += 1;
    if (newPassword.match(/[0-9]/)) strength += 1;
    if (newPassword.match(/[^a-zA-Z0-9]/)) strength += 1;
    setPasswordStrength(strength);
  };

  const getPasswordStrengthMessage = () => {
    if (passwordStrength === 0) return '';
    if (passwordStrength <= 2) return <p className="password-strength weak">Weak password. Try adding more characters, numbers, and symbols.</p>;
    if (passwordStrength === 3) return <p className="password-strength moderate">Moderate password. Good, but could be stronger.</p>;
    if (passwordStrength === 4) return <p className="password-strength strong">Strong password. Excellent!</p>;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userData: UserData = { email };
    onLogin(userData);
  };

  return (
    <div className="auth-form-container">
      <h3>{isLoginMode ? 'Login' : 'Sign Up'}</h3>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input 
            type="email" 
            id="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group password-field">
          <label htmlFor="password">Password</label>
          <input 
            type={showPassword ? 'text' : 'password'}
            id="password"
            value={password} 
            onChange={handlePasswordChange}
            required 
          />
          <span onClick={() => setShowPassword(!showPassword)} className="toggle-password">
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
          {!isLoginMode && getPasswordStrengthMessage()}
        </div>
        <button type="submit" className="auth-btn">
          {isLoginMode ? 'Login' : 'Sign Up'}
        </button>
      </form>
      <div className="toggle-mode">
        {isLoginMode ? (
          <p>Don't have an account? <span onClick={() => setIsLoginMode(false)}>Sign Up</span></p>
        ) : (
          <p>Already have an account? <span onClick={() => setIsLoginMode(true)}>Login</span></p>
        )}
      </div>
    </div>
  );
};

export default AuthForm;