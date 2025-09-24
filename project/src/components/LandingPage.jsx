import { MapPin, Users, Star, ArrowRight, Heart, Shield, Camera } from 'lucide-react'

function LandingPage({ onNavigate }) {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero-gradient" style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("https://images.pexels.com/photos/1098365/pexels-photo-1098365.jpeg") center/cover',
          opacity: 0.1,
          zIndex: 1
        }} />
        
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '40px'
          }}>
            <div style={{ flex: '1', minWidth: '300px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <MapPin size={48} color="white" />
                <h1 style={{ 
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
                  fontWeight: '800', 
                  color: 'white',
                  margin: 0,
                  lineHeight: 1.2
                }}>
                  Aura Guide
                </h1>
              </div>
              
              <h2 style={{ 
                fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', 
                fontWeight: '600', 
                color: 'white',
                marginBottom: '24px',
                opacity: 0.95
              }}>
                Discover the Incredible Beauty of India
              </h2>
              
              <p style={{ 
                fontSize: '1.25rem', 
                color: 'white', 
                marginBottom: '40px',
                opacity: 0.9,
                lineHeight: 1.6,
                maxWidth: '600px'
              }}>
                Explore breathtaking destinations, rich cultural heritage, and unforgettable experiences across the diverse landscapes of India. From the majestic Himalayas to serene backwaters, discover your next adventure.
              </p>
              
              <div style={{ 
                display: 'flex', 
                gap: '20px', 
                flexWrap: 'wrap',
                marginBottom: '32px'
              }}>
                <button
                  onClick={() => onNavigate('userAuth')}
                  className="btn"
                  style={{
                    background: 'white',
                    color: '#667eea',
                    fontSize: '18px',
                    fontWeight: '700',
                    padding: '16px 32px',
                    minWidth: '180px'
                  }}
                >
                  Get Started <ArrowRight size={20} />
                </button>
                
                <button
                  onClick={() => onNavigate('adminAuth')}
                  className="btn"
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    fontSize: '18px',
                    fontWeight: '700',
                    padding: '16px 32px',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <Shield size={20} />
                  Admin Login
                </button>
              </div>
            </div>
            
            {/* Feature Cards */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '20px',
              minWidth: '300px'
            }}>
              <div className="card" style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <Camera size={24} />
                  <h3 style={{ margin: 0, fontSize: '18px' }}>Beautiful Destinations</h3>
                </div>
                <p style={{ margin: 0, opacity: 0.9 }}>
                  Curated collection of India's most stunning locations with high-quality imagery
                </p>
              </div>
              
              <div className="card" style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <Heart size={24} />
                  <h3 style={{ margin: 0, fontSize: '18px' }}>Personal Favorites</h3>
                </div>
                <p style={{ margin: 0, opacity: 0.9 }}>
                  Save and organize your favorite destinations for future travel planning
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '80px 0', background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ 
              fontSize: '2.5rem', 
              fontWeight: '800', 
              marginBottom: '16px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Explore India Like Never Before
            </h2>
            <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
              Join thousands of travelers discovering the incredible diversity and beauty of India
            </p>
          </div>
          
          <div className="grid grid-3">
            <div style={{ textAlign: 'center' }}>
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
                <MapPin size={40} color="white" />
              </div>
              <h3 style={{ fontSize: '3rem', fontWeight: '800', color: '#667eea', margin: '0 0 8px' }}>50+</h3>
              <p style={{ fontSize: '1.1rem', color: '#666', fontWeight: '600' }}>Amazing Destinations</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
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
                <Users size={40} color="white" />
              </div>
              <h3 style={{ fontSize: '3rem', fontWeight: '800', color: '#667eea', margin: '0 0 8px' }}>10K+</h3>
              <p style={{ fontSize: '1.1rem', color: '#666', fontWeight: '600' }}>Happy Travelers</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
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
                <Star size={40} color="white" />
              </div>
              <h3 style={{ fontSize: '3rem', fontWeight: '800', color: '#667eea', margin: '0 0 8px' }}>4.9</h3>
              <p style={{ fontSize: '1.1rem', color: '#666', fontWeight: '600' }}>Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        padding: '80px 0',
        background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '800', 
            marginBottom: '24px',
            color: '#2d3748'
          }}>
            Ready to Start Your Journey?
          </h2>
          <p style={{ 
            fontSize: '1.2rem', 
            color: '#666', 
            marginBottom: '40px',
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}>
            Join Aura Guide today and discover the most beautiful destinations India has to offer. 
            Create your personalized travel wishlist and plan your next adventure.
          </p>
          
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => onNavigate('userAuth')}
              className="btn btn-primary"
              style={{ fontSize: '18px', padding: '16px 32px' }}
            >
              Sign Up Now <ArrowRight size={20} />
            </button>
            
            <button
              onClick={() => onNavigate('userAuth')}
              className="btn btn-secondary"
              style={{ fontSize: '18px', padding: '16px 32px' }}
            >
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage