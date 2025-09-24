import { MapPin, Heart, User, LogOut, Shield, Home } from 'lucide-react'

function Navbar({ user, admin, currentPage, onNavigate, onLogout, favoritesCount }) {
  const currentUser = user || admin
  const isAdmin = !!admin

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '16px 0',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <MapPin size={32} color="white" />
          <h1 style={{ 
            color: 'white', 
            fontSize: '24px', 
            fontWeight: '800',
            margin: 0
          }}>
            Aura Guide
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {!isAdmin && (
            <>
              <button
                onClick={() => onNavigate('home')}
                className={`btn ${currentPage === 'home' ? 'btn-primary' : 'btn-secondary'}`}
                style={{
                  background: currentPage === 'home' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <Home size={18} />
                Home
              </button>
              
              <button
                onClick={() => onNavigate('favorites')}
                className="btn"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(10px)',
                  position: 'relative'
                }}
              >
                <Heart size={18} />
                Favorites
                {favoritesCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-8px',
                    right: '-8px',
                    background: '#ff6b6b',
                    color: 'white',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    {favoritesCount}
                  </span>
                )}
              </button>
            </>
          )}

          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px',
            padding: '8px 16px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            {isAdmin ? <Shield size={20} color="white" /> : <User size={20} color="white" />}
            <span style={{ color: 'white', fontWeight: '600' }}>
              {isAdmin ? `Admin: ${currentUser.name}` : currentUser.name}
            </span>
          </div>

          <button
            onClick={onLogout}
            className="btn btn-danger"
            style={{
              background: 'rgba(255, 107, 107, 0.9)',
              color: 'white',
              border: 'none'
            }}
          >
            <LogOut size={18} />
            Logout
          </button>

          <button
            onClick={() => onNavigate('about')}
            className={`btn ${currentPage === 'about' ? 'btn-primary' : 'btn-secondary'}`}
            style={{
              background: currentPage === 'about' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(10px)'
            }}
          >
            About Us
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar