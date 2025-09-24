import { useState } from 'react'
import { Users, MapPin, Heart, TrendingUp, Plus, Edit, Trash2, Eye, BarChart3, Download, UserX, UserCheck, UserCog, Calendar } from 'lucide-react'
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

function AdminDashboard({ admin, showNotification }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [destinations, setDestinations] = useState([
    { id: 1, name: "Taj Mahal", category: "Heritage", status: "Active", views: 1250, favorites: 89, description: "Famous monument.", latitude: 27.1751, longitude: 78.0421 },
    { id: 2, name: "Kerala Backwaters", category: "Nature", status: "Active", views: 856, favorites: 67, description: "Beautiful backwaters.", latitude: 9.5012, longitude: 76.3388 },
    { id: 3, name: "Jaipur Palace", category: "Heritage", status: "Active", views: 743, favorites: 45, description: "Historic palace.", latitude: 26.9260, longitude: 75.8235 },
    { id: 4, name: "Goa Beaches", category: "Beach", status: "Active", views: 982, favorites: 78, description: "Popular beaches.", latitude: 15.2993, longitude: 74.1240 }
  ])
  const [users, setUsers] = useState([
    { id: 1, name: "Rahul Sharma", email: "rahul@example.com", joinDate: "2024-01-15", favorites: 12, banned: false },
    { id: 2, name: "Priya Patel", email: "priya@example.com", joinDate: "2024-01-20", favorites: 8, banned: false },
    { id: 3, name: "Amit Kumar", email: "amit@example.com", joinDate: "2024-02-01", favorites: 15, banned: false },
    { id: 4, name: "Sneha Reddy", email: "sneha@example.com", joinDate: "2024-03-10", favorites: 10, banned: false },
    { id: 5, name: "Vikram Singh", email: "vikram@example.com", joinDate: "2024-03-22", favorites: 7, banned: false },
    { id: 6, name: "Anjali Mehta", email: "anjali@example.com", joinDate: "2024-04-05", favorites: 13, banned: false },
    { id: 7, name: "Rohit Verma", email: "rohit@example.com", joinDate: "2024-04-18", favorites: 9, banned: false },
    { id: 8, name: "Kiran Joshi", email: "kiran@example.com", joinDate: "2024-05-02", favorites: 11, banned: false },
    { id: 9, name: "Meera Nair", email: "meera@example.com", joinDate: "2024-05-15", favorites: 6, banned: false },
    { id: 10, name: "Suresh Das", email: "suresh@example.com", joinDate: "2024-05-28", favorites: 14, banned: false },
    { id: 11, name: "Pooja Iyer", email: "pooja@example.com", joinDate: "2024-06-03", favorites: 8, banned: false },
    { id: 12, name: "Arjun Kapoor", email: "arjun@example.com", joinDate: "2024-06-10", favorites: 10, banned: false },
    { id: 13, name: "Divya Menon", email: "divya@example.com", joinDate: "2024-06-15", favorites: 12, banned: false },
    { id: 14, name: "Manoj Pillai", email: "manoj@example.com", joinDate: "2024-06-18", favorites: 7, banned: false },
    { id: 15, name: "Ritu Singh", email: "ritu@example.com", joinDate: "2024-06-20", favorites: 11, banned: false },
    { id: 16, name: "Farhan Ali", email: "farhan@example.com", joinDate: "2024-06-22", favorites: 9, banned: false },
    { id: 17, name: "Lakshmi Rao", email: "lakshmi@example.com", joinDate: "2024-06-25", favorites: 13, banned: false },
    { id: 18, name: "Nikhil Jain", email: "nikhil@example.com", joinDate: "2024-06-27", favorites: 8, banned: false },
    { id: 19, name: "Sana Sheikh", email: "sana@example.com", joinDate: "2024-06-28", favorites: 10, banned: false },
    { id: 20, name: "Deepak Chawla", email: "deepak@example.com", joinDate: "2024-06-29", favorites: 6, banned: false }
  ])
  const [showAddForm, setShowAddForm] = useState(false)
  const [newDestination, setNewDestination] = useState({
    name: '',
    location: '',
    category: 'Heritage',
    description: '',
    image: ''
  })
  const [editId, setEditId] = useState(null)
  const [editDestination, setEditDestination] = useState({})
  const [scheduledVisits, setScheduledVisits] = useState([
    { id: 1, user: "Rahul Sharma", destination: "Taj Mahal", date: "2024-07-10", note: "Family trip" },
    { id: 2, user: "Priya Patel", destination: "Goa Beaches", date: "2024-08-15", note: "Friends" },
    { id: 3, user: "Sneha Reddy", destination: "Kerala Backwaters", date: "2024-09-05", note: "Honeymoon" },
    { id: 4, user: "Vikram Singh", destination: "Jaipur Palace", date: "2024-10-12", note: "Photography tour" },
    { id: 5, user: "Anjali Mehta", destination: "Taj Mahal", date: "2024-11-20", note: "Solo trip" },
    { id: 6, user: "Rohit Verma", destination: "Goa Beaches", date: "2024-12-25", note: "Christmas vacation" },
    { id: 7, user: "Kiran Joshi", destination: "Kerala Backwaters", date: "2025-01-15", note: "Nature retreat" },
    { id: 8, user: "Meera Nair", destination: "Jaipur Palace", date: "2025-02-10", note: "Cultural tour" },
    { id: 9, user: "Suresh Das", destination: "Goa Beaches", date: "2025-03-05", note: "Beach party" },
    { id: 10, user: "Pooja Iyer", destination: "Taj Mahal", date: "2025-04-12", note: "Anniversary" },
    { id: 11, user: "Arjun Kapoor", destination: "Kerala Backwaters", date: "2025-05-20", note: "Adventure" },
    { id: 12, user: "Divya Menon", destination: "Goa Beaches", date: "2025-06-10", note: "Summer break" },
    { id: 13, user: "Manoj Pillai", destination: "Jaipur Palace", date: "2025-06-15", note: "History lover" },
    { id: 14, user: "Ritu Singh", destination: "Taj Mahal", date: "2025-06-20", note: "First visit" },
    { id: 15, user: "Farhan Ali", destination: "Kerala Backwaters", date: "2025-06-22", note: "Relaxation" },
    { id: 16, user: "Lakshmi Rao", destination: "Goa Beaches", date: "2025-06-25", note: "Family fun" },
    { id: 17, user: "Nikhil Jain", destination: "Jaipur Palace", date: "2025-06-27", note: "Architecture tour" },
    { id: 18, user: "Sana Sheikh", destination: "Taj Mahal", date: "2025-06-28", note: "Photography" },
    { id: 19, user: "Deepak Chawla", destination: "Kerala Backwaters", date: "2025-06-29", note: "Monsoon trip" }
  ])
  const [profile, setProfile] = useState({ name: admin?.name || 'Administrator', email: admin?.email || 'admin@auraguide.com' })
  const [profilePic, setProfilePic] = useState(null)
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' })
  const [passwordMsg, setPasswordMsg] = useState('')
  const [mapModal, setMapModal] = useState({ open: false, destination: null })

  const stats = {
    totalUsers: users.length,
    totalDestinations: destinations.length,
    totalViews: destinations.reduce((sum, dest) => sum + dest.views, 0),
    totalFavorites: destinations.reduce((sum, dest) => sum + dest.favorites, 0)
  }

  const handleAddDestination = (e) => {
    e.preventDefault()
    if (!newDestination.name || !newDestination.location) {
      showNotification('Please fill in all required fields!', 'error')
      return
    }

    const destination = {
      id: destinations.length + 1,
      ...newDestination,
      status: 'Active',
      views: 0,
      favorites: 0
    }

    setDestinations([...destinations, destination])
    setNewDestination({ name: '', location: '', category: 'Heritage', description: '', image: '' })
    setShowAddForm(false)
    showNotification('Destination added successfully!')
  }

  const handleDeleteDestination = (id) => {
    setDestinations(destinations.filter(dest => dest.id !== id))
    showNotification('Destination deleted successfully!')
  }

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  }

  const handleProfilePicChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfilePic(URL.createObjectURL(e.target.files[0]))
    }
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswords(prev => ({ ...prev, [name]: value }))
  }

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    if (!passwords.current || !passwords.new || !passwords.confirm) {
      setPasswordMsg('Please fill in all fields.')
      return
    }
    if (passwords.new !== passwords.confirm) {
      setPasswordMsg('New passwords do not match.')
      return
    }
    setPasswordMsg('Password changed successfully! (Simulated)')
    setPasswords({ current: '', new: '', confirm: '' })
  }

  const openMapModal = (destination) => setMapModal({ open: true, destination })
  const closeMapModal = () => setMapModal({ open: false, destination: null })

  const renderOverview = () => (
    <div>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '32px' }}>
        Dashboard Overview
      </h2>

      {/* Stats Grid */}
      <div className="grid grid-4" style={{ marginBottom: '40px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px'
          }}>
            <Users size={30} color="white" />
          </div>
          <h3 style={{ fontSize: '2rem', fontWeight: '800', color: '#667eea', margin: '0 0 8px' }}>
            {stats.totalUsers}
          </h3>
          <p style={{ color: '#666', fontWeight: '600' }}>Total Users</p>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{
            background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px'
          }}>
            <MapPin size={30} color="white" />
          </div>
          <h3 style={{ fontSize: '2rem', fontWeight: '800', color: '#10B981', margin: '0 0 8px' }}>
            {stats.totalDestinations}
          </h3>
          <p style={{ color: '#666', fontWeight: '600' }}>Destinations</p>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{
            background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px'
          }}>
            <Eye size={30} color="white" />
          </div>
          <h3 style={{ fontSize: '2rem', fontWeight: '800', color: '#F59E0B', margin: '0 0 8px' }}>
            {stats.totalViews.toLocaleString()}
          </h3>
          <p style={{ color: '#666', fontWeight: '600' }}>Total Views</p>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{
            background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px'
          }}>
            <Heart size={30} color="white" />
          </div>
          <h3 style={{ fontSize: '2rem', fontWeight: '800', color: '#EF4444', margin: '0 0 8px' }}>
            {stats.totalFavorites}
          </h3>
          <p style={{ color: '#666', fontWeight: '600' }}>Total Favorites</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-2">
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '20px' }}>
            Popular Destinations
          </h3>
          {destinations
            .sort((a, b) => b.views - a.views)
            .slice(0, 5)
            .map(destination => (
              <div key={destination.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: '1px solid #e2e8f0'
              }}>
                <div>
                  <div style={{ fontWeight: '600' }}>{destination.name}</div>
                  <div style={{ fontSize: '14px', color: '#666' }}>{destination.category}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: '600', color: '#667eea' }}>{destination.views} views</div>
                  <div style={{ fontSize: '14px', color: '#666' }}>{destination.favorites} favorites</div>
                </div>
              </div>
            ))}
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '20px' }}>
            Recent Users
          </h3>
          {users.slice(0, 5).map(user => (
            <div key={user.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 0',
              borderBottom: '1px solid #e2e8f0'
            }}>
              <div>
                <div style={{ fontWeight: '600' }}>{user.name}</div>
                <div style={{ fontSize: '14px', color: '#666' }}>{user.email}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '14px', color: '#666' }}>Joined: {user.joinDate}</div>
                <div style={{ fontSize: '14px', color: '#667eea' }}>{user.favorites} favorites</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderDestinations = () => (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '32px' 
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', margin: 0 }}>
          Manage Destinations
        </h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => exportCSV(destinations, 'destinations.csv')}
            className="btn btn-secondary"
          >
            <Download size={16} /> Export CSV
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn btn-primary"
          >
            <Plus size={20} />
            Add Destination
          </button>
        </div>
      </div>

      {showAddForm && (
        <div className="card" style={{ marginBottom: '32px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '20px' }}>
            Add New Destination
          </h3>
          <form onSubmit={handleAddDestination}>
            <div className="grid grid-2" style={{ marginBottom: '20px' }}>
              <div className="form-group">
                <label className="form-label">Destination Name *</label>
                <input
                  type="text"
                  value={newDestination.name}
                  onChange={(e) => setNewDestination({...newDestination, name: e.target.value})}
                  className="form-input"
                  placeholder="Enter destination name"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Location *</label>
                <input
                  type="text"
                  value={newDestination.location}
                  onChange={(e) => setNewDestination({...newDestination, location: e.target.value})}
                  className="form-input"
                  placeholder="Enter location"
                  required
                />
              </div>
            </div>

            <div className="grid grid-2" style={{ marginBottom: '20px' }}>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  value={newDestination.category}
                  onChange={(e) => setNewDestination({...newDestination, category: e.target.value})}
                  className="form-input"
                >
                  <option value="Heritage">Heritage</option>
                  <option value="Nature">Nature</option>
                  <option value="Beach">Beach</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Spiritual">Spiritual</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input
                  type="url"
                  value={newDestination.image}
                  onChange={(e) => setNewDestination({...newDestination, image: e.target.value})}
                  className="form-input"
                  placeholder="Enter image URL"
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '20px' }}>
              <label className="form-label">Description</label>
              <textarea
                value={newDestination.description}
                onChange={(e) => setNewDestination({...newDestination, description: e.target.value})}
                className="form-input"
                rows="3"
                placeholder="Enter destination description"
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="submit" className="btn btn-primary">
                Add Destination
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                <th>Name</th><th>Category</th><th>Status</th><th>Views</th><th>Favorites</th><th>Description</th><th>Map</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {destinations.map(destination => (
                <tr key={destination.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  {editId === destination.id ? (
                    <>
                      <td><input value={editDestination.name} onChange={e => setEditDestination({ ...editDestination, name: e.target.value })} /></td>
                      <td><input value={editDestination.category} onChange={e => setEditDestination({ ...editDestination, category: e.target.value })} /></td>
                      <td><input value={editDestination.status} onChange={e => setEditDestination({ ...editDestination, status: e.target.value })} /></td>
                      <td><input value={editDestination.views} onChange={e => setEditDestination({ ...editDestination, views: e.target.value })} /></td>
                      <td><input value={editDestination.favorites} onChange={e => setEditDestination({ ...editDestination, favorites: e.target.value })} /></td>
                      <td><input value={editDestination.description} onChange={e => setEditDestination({ ...editDestination, description: e.target.value })} /></td>
                      <td></td>
                      <td>
                        <button className="btn btn-primary" onClick={saveEdit} style={{ marginRight: 4 }}>Save</button>
                        <button className="btn btn-secondary" onClick={cancelEdit}>Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{destination.name}</td>
                      <td>{destination.category}</td>
                      <td>{destination.status}</td>
                      <td>{destination.views}</td>
                      <td>{destination.favorites}</td>
                      <td>{destination.description}</td>
                      <td>
                        <div style={{ width: 120, height: 80, cursor: 'pointer' }} onClick={() => openMapModal(destination)}>
                          <MapContainer
                            center={[destination.latitude, destination.longitude]}
                            zoom={6}
                            style={{ width: '100%', height: '100%', borderRadius: 8 }}
                            scrollWheelZoom={false}
                            dragging={false}
                            doubleClickZoom={false}
                            zoomControl={false}
                            attributionControl={false}
                            keyboard={false}
                          >
                            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                            <Marker position={[destination.latitude, destination.longitude]} />
                          </MapContainer>
                        </div>
                      </td>
                      <td>
                        <button onClick={() => startEdit(destination)} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}><Edit size={14} /></button>
                        <button onClick={() => handleDeleteDestination(destination.id)} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }}><Trash2 size={14} /></button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {mapModal.open && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{ background: 'white', borderRadius: 12, padding: 24, minWidth: 400, maxWidth: 600, position: 'relative' }}>
            <button onClick={closeMapModal} style={{ position: 'absolute', top: 12, right: 12, background: 'none', border: 'none', fontSize: 20, cursor: 'pointer' }}>×</button>
            <h3 style={{ marginBottom: 16 }}>{mapModal.destination.name}</h3>
            <div style={{ width: 500, height: 300, marginBottom: 16 }}>
              <MapContainer
                center={[mapModal.destination.latitude, mapModal.destination.longitude]}
                zoom={10}
                style={{ width: '100%', height: '100%', borderRadius: 8 }}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={[mapModal.destination.latitude, mapModal.destination.longitude]}>
                  <Popup>
                    <div>
                      <strong>{mapModal.destination.name}</strong><br />
                      {mapModal.destination.description}
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
            <div><strong>Category:</strong> {mapModal.destination.category}</div>
            <div><strong>Location:</strong> {mapModal.destination.location}</div>
            <div><strong>Status:</strong> {mapModal.destination.status}</div>
            <div><strong>Views:</strong> {mapModal.destination.views}</div>
            <div><strong>Favorites:</strong> {mapModal.destination.favorites}</div>
          </div>
        </div>
      )}
    </div>
  )

  const renderUsers = () => (
    <div>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '32px' }}>
        User Management
      </h2>
      <div className="card" style={{ marginBottom: '16px' }}>
        <button onClick={() => exportCSV(users, 'users.csv')} className="btn btn-secondary"><Download size={16} /> Export Users CSV</button>
      </div>
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                <th>Name</th><th>Email</th><th>Join Date</th><th>Favorites</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.joinDate}</td>
                  <td>{user.favorites}</td>
                  <td>{user.banned ? 'Banned' : 'Active'}</td>
                  <td>
                    <button onClick={() => toggleBan(user.id)} className={`btn ${user.banned ? 'btn-primary' : 'btn-danger'}`} style={{ padding: '6px 12px', fontSize: '12px' }}>
                      {user.banned ? <UserCheck size={14} /> : <UserX size={14} />} {user.banned ? 'Unban' : 'Ban'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderScheduledVisits = () => (
    <div>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '32px' }}>Scheduled Visits</h2>
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                <th>User</th><th>Destination</th><th>Date</th><th>Note</th>
              </tr>
            </thead>
            <tbody>
              {scheduledVisits.map(visit => (
                <tr key={visit.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td>{visit.user}</td>
                  <td>{visit.destination}</td>
                  <td>{visit.date}</td>
                  <td>{visit.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderProfile = () => (
    <div>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '32px' }}>Admin Profile</h2>
      <div className="card" style={{ maxWidth: 500, marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 24 }}>
          <div>
            <img
              src={profilePic || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(profile.name)}
              alt="Profile"
              style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '2px solid #667eea' }}
            />
            <input type="file" accept="image/*" onChange={handleProfilePicChange} style={{ marginTop: 8 }} />
          </div>
          <div>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="form-input" name="name" value={profile.name} onChange={handleProfileChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" name="email" value={profile.email} onChange={handleProfileChange} />
            </div>
          </div>
        </div>
      </div>
      <div className="card" style={{ maxWidth: 500, marginBottom: 32 }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: 16 }}>Change Password</h3>
        <form onSubmit={handlePasswordSubmit}>
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <input type="password" className="form-input" name="current" value={passwords.current} onChange={handlePasswordChange} />
          </div>
          <div className="form-group">
            <label className="form-label">New Password</label>
            <input type="password" className="form-input" name="new" value={passwords.new} onChange={handlePasswordChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input type="password" className="form-input" name="confirm" value={passwords.confirm} onChange={handlePasswordChange} />
          </div>
          <button type="submit" className="btn btn-primary">Change Password</button>
          {passwordMsg && <div style={{ marginTop: 12, color: passwordMsg.includes('success') ? 'green' : 'red' }}>{passwordMsg}</div>}
        </form>
      </div>
      <div className="card" style={{ maxWidth: 500 }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: 16 }}>Admin Activity Summary</h3>
        <ul style={{ color: '#444', fontSize: '1rem', lineHeight: 1.7 }}>
          <li><strong>Destinations Managed:</strong> {destinations.length}</li>
          <li><strong>Users Registered:</strong> {users.length}</li>
          <li><strong>Scheduled Visits:</strong> {scheduledVisits.length}</li>
          <li><strong>Total Views:</strong> {stats.totalViews}</li>
          <li><strong>Total Favorites:</strong> {stats.totalFavorites}</li>
        </ul>
      </div>
    </div>
  )

  const renderAnalytics = () => (
    <div>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '32px' }}>
        Analytics & Reports
      </h2>

      <div className="grid grid-2" style={{ marginBottom: '40px' }}>
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '20px' }}>
            <BarChart3 size={24} style={{ display: 'inline', marginRight: '8px' }} />
            Most Popular Categories
          </h3>
          {['Heritage', 'Nature', 'Beach', 'Adventure', 'Spiritual'].map((category, index) => {
            const count = destinations.filter(d => d.category === category).length
            const percentage = count > 0 ? (count / destinations.length) * 100 : 0
            
            return (
              <div key={category} style={{ marginBottom: '16px' }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginBottom: '4px' 
                }}>
                  <span>{category}</span>
                  <span>{count} destinations</span>
                </div>
                <div style={{
                  background: '#e2e8f0',
                  height: '8px',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    height: '100%',
                    width: `${percentage}%`,
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            )
          })}
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '20px' }}>
            <TrendingUp size={24} style={{ display: 'inline', marginRight: '8px' }} />
            Performance Metrics
          </h3>
          <div style={{ marginBottom: '20px' }}>
            <div style={{ 
              fontSize: '2rem', 
              fontWeight: '800', 
              color: '#667eea',
              marginBottom: '4px'
            }}>
              {(stats.totalViews / stats.totalDestinations).toFixed(0)}
            </div>
            <div style={{ color: '#666' }}>Average views per destination</div>
          </div>
          <div style={{ marginBottom: '20px' }}>
            <div style={{ 
              fontSize: '2rem', 
              fontWeight: '800', 
              color: '#10B981',
              marginBottom: '4px'
            }}>
              {((stats.totalFavorites / stats.totalViews) * 100).toFixed(1)}%
            </div>
            <div style={{ color: '#666' }}>View to favorite conversion rate</div>
          </div>
          <div>
            <div style={{ 
              fontSize: '2rem', 
              fontWeight: '800', 
              color: '#F59E0B',
              marginBottom: '4px'
            }}>
              {(stats.totalFavorites / stats.totalUsers).toFixed(1)}
            </div>
            <div style={{ color: '#666' }}>Average favorites per user</div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderHeatmap = () => (
    <div>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '32px' }}>Destination Popularity Heatmap</h2>
      <div className="card" style={{ height: '500px', width: '100%', overflow: 'hidden' }}>
        <MapContainer center={[22.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {destinations.map(dest => (
            <CircleMarker
              key={dest.id}
              center={[dest.latitude, dest.longitude]}
              radius={8 + Math.log(dest.views + 1)}
              pathOptions={{ color: '#764ba2', fillColor: '#667eea', fillOpacity: 0.7 }}
            >
              <Popup>
                <div style={{ minWidth: '160px' }}>
                  <strong>{dest.name}</strong><br />
                  <span>Views: {dest.views}</span><br />
                  <span>Favorites: {dest.favorites}</span><br />
                  <span>Category: {dest.category}</span>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  )

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'destinations', label: 'Destinations', icon: MapPin },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'scheduled', label: 'Scheduled Visits', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'heatmap', label: 'Heatmap', icon: MapPin },
    { id: 'profile', label: 'Profile', icon: UserCog }
  ]

  return (
    <div className="fade-in" style={{ padding: '40px 0', minHeight: '100vh' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '800', 
            marginBottom: '8px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Admin Dashboard
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#666' }}>
            Manage destinations, users, and monitor platform performance
          </p>
        </div>

        {/* Navigation Tabs */}
        <div style={{ 
          display: 'flex', 
          gap: '4px', 
          marginBottom: '40px',
          borderBottom: '2px solid #e2e8f0',
          flexWrap: 'wrap'
        }}>
          {tabs.map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
                style={{
                  borderRadius: '12px 12px 0 0',
                  marginBottom: '-2px',
                  background: activeTab === tab.id 
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                    : 'transparent',
                  border: activeTab === tab.id ? 'none' : '2px solid transparent',
                  borderBottom: activeTab === tab.id ? '2px solid transparent' : '2px solid transparent'
                }}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'destinations' && renderDestinations()}
          {activeTab === 'users' && renderUsers()}
          {activeTab === 'scheduled' && renderScheduledVisits()}
          {activeTab === 'analytics' && renderAnalytics()}
          {activeTab === 'heatmap' && renderHeatmap()}
          {activeTab === 'profile' && renderProfile()}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard