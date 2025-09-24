import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import LandingPage from './components/LandingPage'
import UserAuth from './components/UserAuth'
import AdminAuth from './components/AdminAuth'
import HomePage from './components/HomePage'
import AdminDashboard from './components/AdminDashboard'
import Notification from './components/Notification'
import AboutUs from './components/AboutUs'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [user, setUser] = useState(null)
  const [admin, setAdmin] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [notification, setNotification] = useState(null)

  // Load saved data on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem('auraGuideUser')
    const savedAdmin = localStorage.getItem('auraGuideAdmin')
    const savedFavorites = localStorage.getItem('auraGuideFavorites')
    
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setCurrentPage('home')
    }
    if (savedAdmin) {
      setAdmin(JSON.parse(savedAdmin))
      setCurrentPage('adminDashboard')
    }
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('auraGuideFavorites', JSON.stringify(favorites))
  }, [favorites])

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }

  const handleUserLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('auraGuideUser', JSON.stringify(userData))
    setCurrentPage('home')
    showNotification(`Welcome back, ${userData.name}!`)
  }

  const handleAdminLogin = (adminData) => {
    setAdmin(adminData)
    localStorage.setItem('auraGuideAdmin', JSON.stringify(adminData))
    setCurrentPage('adminDashboard')
    showNotification(`Welcome, Admin ${adminData.name}!`)
  }

  const handleLogout = () => {
    setUser(null)
    setAdmin(null)
    localStorage.removeItem('auraGuideUser')
    localStorage.removeItem('auraGuideAdmin')
    setCurrentPage('landing')
    showNotification('Logged out successfully!')
  }

  const toggleFavorite = (destinationId) => {
    setFavorites(prev => {
      const isCurrentlyFavorite = prev.includes(destinationId)
      if (isCurrentlyFavorite) {
        showNotification('Removed from favorites!', 'success')
        return prev.filter(id => id !== destinationId)
      } else {
        showNotification('Added to favorites!', 'success')
        return [...prev, destinationId]
      }
    })
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} />
      case 'userAuth':
        return (
          <UserAuth 
            onLogin={handleUserLogin}
            onNavigate={setCurrentPage}
            showNotification={showNotification}
          />
        )
      case 'adminAuth':
        return (
          <AdminAuth 
            onLogin={handleAdminLogin}
            onNavigate={setCurrentPage}
            showNotification={showNotification}
          />
        )
      case 'home':
        return (
          <HomePage 
            user={user}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            showNotification={showNotification}
          />
        )
      case 'favorites':
        if (!user) {
          return <div style={{ padding: 40, textAlign: 'center' }}><h2>Please sign in to view your favorites.</h2></div>
        }
        return (
          <HomePage
            user={user}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            showNotification={showNotification}
            onlyFavorites={true}
          />
        )
      case 'adminDashboard':
        return (
          <AdminDashboard 
            admin={admin}
            showNotification={showNotification}
          />
        )
      case 'about':
        return <AboutUs />
      default:
        return <LandingPage onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="App">
      {(user || admin) && (
        <Navbar 
          user={user}
          admin={admin}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          onLogout={handleLogout}
          favoritesCount={favorites.length}
        />
      )}
      {renderCurrentPage()}
      {notification && (
        <Notification 
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  )
}

export default App