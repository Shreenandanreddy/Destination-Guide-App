import { useState } from 'react'
import { Shield, Mail, Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react'

function AdminAuth({ onLogin, onNavigate, showNotification }) {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Simple admin validation - in real app, this would be server-side
    if (formData.email === 'admin@auraguide.com' && formData.password === 'admin123') {
      const adminData = {
        id: 'admin',
        name: 'Administrator',
        email: formData.email,
        role: 'admin'
      }
      onLogin(adminData)
    } else {
      showNotification('Invalid admin credentials!', 'error')
    }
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
            <Shield size={40} color="white" />
          </div>
          <h2 style={{ 
            fontSize: '2rem', 
            fontWeight: '800', 
            marginBottom: '8px',
            color: '#2d3748'
          }}>
            Admin Portal
          </h2>
          <p style={{ color: '#666', fontSize: '16px' }}>
            Secure access for administrators only
          </p>
          <div style={{
            background: '#fef5e7',
            border: '1px solid #f6ad55',
            borderRadius: '8px',
            padding: '12px',
            marginTop: '16px',
            fontSize: '14px',
            color: '#744210'
          }}>
            Demo: admin@auraguide.com / admin123
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Admin Email</label>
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
                placeholder="Enter admin email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Admin Password</label>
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
                placeholder="Enter admin password"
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

          <button type="submit" className="btn btn-primary" style={{ 
            width: '100%', 
            fontSize: '16px',
            fontWeight: '700',
            marginBottom: '24px'
          }}>
            Access Admin Dashboard
          </button>
        </form>

        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => onNavigate('userAuth')}
            className="btn btn-secondary"
            style={{ width: '100%' }}
          >
            User Login Instead
          </button>
        </div>
      </div>
    </div>
  )
}

export default AdminAuth