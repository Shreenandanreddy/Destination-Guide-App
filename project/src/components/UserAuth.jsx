import { useState } from 'react'
import { User, Mail, Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react'

function UserAuth({ onLogin, onNavigate, showNotification }) {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!isLogin) {
      // Signup validation
      if (formData.password !== formData.confirmPassword) {
        showNotification('Passwords do not match!', 'error')
        return
      }
      if (formData.password.length < 6) {
        showNotification('Password must be at least 6 characters long!', 'error')
        return
      }
    }

    // Simple validation
    if (!formData.email || !formData.password) {
      showNotification('Please fill in all required fields!', 'error')
      return
    }

    if (!isLogin && !formData.name) {
      showNotification('Please enter your name!', 'error')
      return
    }

    // Simulate authentication
    const userData = {
      id: Date.now(),
      name: formData.name || formData.email.split('@')[0],
      email: formData.email
    }

    if (isLogin) {
      showNotification('Login successful!')
    } else {
      showNotification('Account created successfully!')
    }

    onLogin(userData)
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="card fade-in" style={{ 
        width: '100%', 
        maxWidth: '440px',
        background: 'white',
        position: 'relative'
      }}>
        <button
          onClick={() => onNavigate('landing')}
          className="btn btn-secondary"
          style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            padding: '8px 12px',
            minHeight: 'auto'
          }}
        >
          <ArrowLeft size={16} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '32px', paddingTop: '20px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px'
          }}>
            <User size={40} color="white" />
          </div>
          <h2 style={{ 
            fontSize: '2rem', 
            fontWeight: '800', 
            marginBottom: '8px',
            color: '#2d3748'
          }}>
            {isLogin ? 'Welcome Back!' : 'Join Aura Guide'}
          </h2>
          <p style={{ color: '#666', fontSize: '16px' }}>
            {isLogin 
              ? 'Sign in to continue your journey' 
              : 'Create an account to start exploring'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={20} style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#666'
                }} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  style={{ paddingLeft: '44px' }}
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={20} style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#666'
              }} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                style={{ paddingLeft: '44px' }}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#666'
              }} />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="form-input"
                style={{ paddingLeft: '44px', paddingRight: '44px' }}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#666'
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={20} style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#666'
                }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="form-input"
                  style={{ paddingLeft: '44px' }}
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ 
            width: '100%', 
            fontSize: '16px',
            fontWeight: '700',
            marginBottom: '24px'
          }}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#666', marginBottom: '16px' }}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </p>
          <button
            onClick={() => {
              setIsLogin(!isLogin)
              setFormData({ name: '', email: '', password: '', confirmPassword: '' })
            }}
            className="btn btn-secondary"
            style={{ width: '100%' }}
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default UserAuth