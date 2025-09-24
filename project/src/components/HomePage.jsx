import { useState } from 'react'
import { Heart, MapPin, Star, Camera, Clock, Users, Mountain, X, Calendar, Phone, Globe, Navigation } from 'lucide-react'

function HomePage({ user, favorites, onToggleFavorite, showNotification, onlyFavorites }) {
  // Sample destinations data for India
  const destinations = [
    {
      id: 1,
      name: "Taj Mahal",
      location: "Agra, Uttar Pradesh",
      category: "Heritage",
      rating: 4.9,
      image: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg",
      description: "One of the Seven Wonders of the World, this ivory-white marble mausoleum is a symbol of eternal love.",
      highlights: ["World Heritage Site", "Mughal Architecture", "Symbol of Love"],
      detailedDescription: "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in the Indian city of Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal; it also houses the tomb of Shah Jahan himself.",
      bestTimeToVisit: "October to March",
      entryFee: "₹50 for Indians, ₹1100 for foreigners",
      timings: "6:00 AM to 6:30 PM (Closed on Fridays)",
      nearbyAttractions: ["Agra Fort", "Mehtab Bagh", "Itmad-ud-Daulah"],
      howToReach: "Agra is well connected by road, rail, and air. The nearest airport is Agra Airport (12 km away).",
      tips: ["Visit during sunrise or sunset for the best views", "Book tickets online to avoid queues", "Photography inside the main mausoleum is not allowed"],
      latitude: 27.1751,
      longitude: 78.0421
    },
    {
      id: 2,
      name: "Kerala Backwaters",
      location: "Alleppey, Kerala",
      category: "Nature",
      rating: 4.8,
      image: "https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg",
      description: "Serene network of lagoons, lakes, and canals that offer a unique houseboat experience.",
      highlights: ["Houseboat Experience", "Coconut Palms", "Peaceful Waters"],
      detailedDescription: "The Kerala backwaters are a network of brackish lagoons and lakes lying parallel to the Arabian Sea coast of Kerala state in southern India. The backwaters include five large lakes linked by canals, both man-made and natural, fed by 38 rivers, and extending virtually half the length of Kerala state.",
      bestTimeToVisit: "November to February",
      entryFee: "Houseboat rates: ₹8,000 - ₹25,000 per day",
      timings: "24/7 (Houseboat stays available)",
      nearbyAttractions: ["Kumarakom Bird Sanctuary", "Vembanad Lake", "Pathiramanal Island"],
      howToReach: "Kochi International Airport is the nearest (85 km). Alleppey railway station is well connected.",
      tips: ["Book houseboats in advance during peak season", "Try local Kerala cuisine on board", "Carry mosquito repellent"],
      latitude: 9.5012,
      longitude: 76.3388
    },
    {
      id: 3,
      name: "Jaipur City Palace",
      location: "Jaipur, Rajasthan",
      category: "Heritage",
      rating: 4.7,
      image: "https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg",
      description: "Magnificent palace complex showcasing the grandeur of Rajasthani architecture.",
      highlights: ["Royal Architecture", "Museums", "Pink City"],
      detailedDescription: "The City Palace in Jaipur was established at the same time as the city of Jaipur, by Maharaja Sawai Jai Singh II, who moved his court to Jaipur from Amber, in 1727. The royal family of Jaipur still lives in a part of the palace. The palace complex incorporates an impressive and vast array of courtyards, gardens and buildings.",
      bestTimeToVisit: "October to March",
      entryFee: "₹200 for Indians, ₹500 for foreigners",
      timings: "9:30 AM to 5:00 PM",
      nearbyAttractions: ["Hawa Mahal", "Jantar Mantar", "Amber Fort"],
      howToReach: "Jaipur International Airport is 13 km away. Jaipur Junction is the main railway station.",
      tips: ["Hire a guide for detailed history", "Visit the museum inside the palace", "Combine with other Jaipur attractions"],
      latitude: 26.9260,
      longitude: 75.8235
    },
    {
      id: 4,
      name: "Goa Beaches",
      location: "Goa",
      category: "Beach",
      rating: 4.6,
      image: "https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg",
      description: "Golden sandy beaches with Portuguese colonial architecture and vibrant nightlife.",
      highlights: ["Golden Beaches", "Water Sports", "Nightlife"],
      detailedDescription: "Goa is a state in western India with coastlines stretching along the Arabian Sea. Its long history as a Portuguese colony prior to 1961 is evident in its preserved 17th-century churches and the area's tropical spice plantations. Goa is also known for its beaches, ranging from popular stretches at Baga and Palolem to those in laid-back fishing villages such as Agonda.",
      bestTimeToVisit: "November to February",
      entryFee: "Free (Beach access)",
      timings: "24/7",
      nearbyAttractions: ["Old Goa Churches", "Dudhsagar Falls", "Spice Plantations"],
      howToReach: "Goa International Airport at Dabolim. Well connected by train and road.",
      tips: ["Try water sports at Baga Beach", "Explore Portuguese architecture in Old Goa", "Enjoy fresh seafood at beach shacks"],
      latitude: 15.2993,
      longitude: 74.1240
    },
    {
      id: 5,
      name: "Ladakh Mountains",
      location: "Ladakh, Jammu & Kashmir",
      category: "Adventure",
      rating: 4.9,
      image: "https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg",
      description: "High-altitude desert with stunning monasteries and breathtaking mountain landscapes.",
      highlights: ["High Altitude", "Monasteries", "Adventure Sports"],
      detailedDescription: "Ladakh is a region administered by India as a union territory, and constituting a part of the larger Kashmir region, which has been the subject of dispute between India, Pakistan, and China since 1947. It is known for its remote mountain beauty and culture.",
      bestTimeToVisit: "May to September",
      entryFee: "Inner Line Permit required for some areas",
      timings: "Seasonal accessibility",
      nearbyAttractions: ["Pangong Lake", "Nubra Valley", "Hemis Monastery"],
      howToReach: "Leh Airport is the main gateway. Road access via Manali or Srinagar (seasonal).",
      tips: ["Acclimatize properly due to high altitude", "Carry warm clothing even in summer", "Respect local Buddhist culture"],
      latitude: 34.1526,
      longitude: 77.5771
    },
    {
      id: 6,
      name: "Mysore Palace",
      location: "Mysore, Karnataka",
      category: "Heritage",
      rating: 4.8,
      image: "https://images.pexels.com/photos/7139884/pexels-photo-7139884.jpeg",
      description: "Opulent palace known for its Indo-Saracenic architecture and grandeur.",
      highlights: ["Royal Heritage", "Architecture", "Light Show"],
      detailedDescription: "The Mysore Palace is a historical palace and a royal residence at Mysore in the Indian State of Karnataka. It is the official residence of the Wadiyar dynasty and the seat of the Kingdom of Mysore. The palace is in the centre of Mysore, and faces the Chamundi Hills eastward.",
      bestTimeToVisit: "October to March",
      entryFee: "₹70 for Indians, ₹200 for foreigners",
      timings: "10:00 AM to 5:30 PM",
      nearbyAttractions: ["Chamundi Hills", "Brindavan Gardens", "St. Philomena's Church"],
      howToReach: "Mysore Airport is 12 km away. Well connected by train and road from Bangalore.",
      tips: ["Visit during Dussehra festival for special celebrations", "Don't miss the evening illumination", "Audio guides available in multiple languages"],
      latitude: 12.3051,
      longitude: 76.6551
    },
    {
      id: 7,
      name: "Munnar Tea Gardens",
      location: "Munnar, Kerala",
      category: "Nature",
      rating: 4.7,
      image: "https://images.pexels.com/photos/4983184/pexels-photo-4983184.jpeg",
      description: "Rolling hills covered with emerald tea plantations and cool mountain air.",
      highlights: ["Tea Plantations", "Hill Station", "Cool Climate"],
      detailedDescription: "Munnar is a town in the Western Ghats mountain range in India's Kerala state. A hill station and former resort for the British Raj elite, it's surrounded by rolling hills dotted with tea plantations established in the late 19th century.",
      bestTimeToVisit: "September to March",
      entryFee: "Tea plantation tours: ₹100-500",
      timings: "Tea gardens: 8:00 AM to 5:00 PM",
      nearbyAttractions: ["Eravikulam National Park", "Mattupetty Dam", "Echo Point"],
      howToReach: "Kochi Airport is 110 km away. Nearest railway station is Aluva (110 km).",
      tips: ["Visit tea factories to learn about tea processing", "Try fresh tea at local plantations", "Carry warm clothes as it gets cold"],
      latitude: 10.0889,
      longitude: 77.0595
    },
    {
      id: 8,
      name: "Varanasi Ghats",
      location: "Varanasi, Uttar Pradesh",
      category: "Spiritual",
      rating: 4.5,
      image: "https://images.pexels.com/photos/3581045/pexels-photo-3581045.jpeg",
      description: "Ancient city on the banks of Ganges, spiritual heart of India.",
      highlights: ["Sacred Ganges", "Ancient Temples", "Spiritual Experience"],
      detailedDescription: "Varanasi is a city in the northern Indian state of Uttar Pradesh dating to the 11th century B.C. Regarded as the spiritual capital of India, the city draws Hindu pilgrims who bathe in the Ganges River's sacred waters and perform funeral rites.",
      bestTimeToVisit: "October to March",
      entryFee: "Free (Ghat access)",
      timings: "24/7",
      nearbyAttractions: ["Sarnath", "Kashi Vishwanath Temple", "Banaras Hindu University"],
      howToReach: "Varanasi Airport is 25 km away. Varanasi Junction is well connected by rail.",
      tips: ["Take a boat ride during sunrise", "Respect religious customs", "Try local street food carefully"],
      latitude: 25.2820,
      longitude: 82.9563
    },
    {
      id: 9,
      name: "Hampi Ruins",
      location: "Hampi, Karnataka",
      category: "Heritage",
      rating: 4.6,
      image: "https://images.pexels.com/photos/325807/pexels-photo-325807.jpeg",
      description: "UNESCO World Heritage site with stunning Vijayanagara empire ruins.",
      highlights: ["Ancient Ruins", "Boulder Landscape", "Heritage Site"],
      detailedDescription: "Hampi was the capital of the Vijayanagara Empire in the 14th century. Chronicles left by Persian and European travellers, particularly the Portuguese, say that Hampi was a prosperous, wealthy and grand city near the Tungabhadra River, with numerous temples, farms and trading markets.",
      bestTimeToVisit: "October to February",
      entryFee: "₹40 for Indians, ₹600 for foreigners",
      timings: "6:00 AM to 6:00 PM",
      nearbyAttractions: ["Virupaksha Temple", "Vittala Temple", "Elephant Stables"],
      howToReach: "Hubli Airport is 144 km away. Hospet Junction is the nearest railway station (13 km).",
      tips: ["Rent a bicycle to explore the ruins", "Carry water and sun protection", "Hire a guide for historical context"],
      latitude: 15.3350,
      longitude: 76.4600
    },
    {
      id: 10,
      name: "Andaman Islands",
      location: "Port Blair, Andaman & Nicobar",
      category: "Beach",
      rating: 4.8,
      image: "https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg",
      description: "Pristine islands with crystal clear waters and pristine coral reefs.",
      highlights: ["Crystal Waters", "Coral Reefs", "Island Paradise"],
      detailedDescription: "The Andaman and Nicobar Islands, one of the seven union territories of India comprising 572 islands of which 37 are inhabited, are a group of islands at the juncture of the Bay of Bengal and Andaman Sea.",
      bestTimeToVisit: "October to May",
      entryFee: "Various activity charges",
      timings: "Island hopping tours available",
      nearbyAttractions: ["Cellular Jail", "Ross Island", "Neil Island"],
      howToReach: "Veer Savarkar International Airport, Port Blair. Ships from Chennai, Kolkata, and Visakhapatnam.",
      tips: ["Book island hopping tours in advance", "Try scuba diving and snorkeling", "Respect marine life and coral reefs"],
      latitude: 11.6234,
      longitude: 92.7265
    },
    {
      id: 11,
      name: "Rishikesh",
      location: "Rishikesh, Uttarakhand",
      category: "Adventure",
      rating: 4.7,
      image: "https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg",
      description: "Adventure sports capital and yoga destination on the banks of Ganges.",
      highlights: ["River Rafting", "Yoga Capital", "Adventure Sports"],
      detailedDescription: "Rishikesh is a city in India's northern state of Uttarakhand, in the Himalayan foothills beside the Ganges River. The river is considered holy, and the city is renowned as a center for studying yoga and meditation.",
      bestTimeToVisit: "February to May, September to November",
      entryFee: "Activity-based charges",
      timings: "Various activity timings",
      nearbyAttractions: ["Laxman Jhula", "Ram Jhula", "Beatles Ashram"],
      howToReach: "Dehradun Airport is 35 km away. Rishikesh railway station is well connected.",
      tips: ["Try white water rafting on the Ganges", "Join yoga classes at ashrams", "Visit during Ganga Aarti in the evening"],
      latitude: 30.0869,
      longitude: 78.2676
    },
    {
      id: 12,
      name: "Darjeeling Hills",
      location: "Darjeeling, West Bengal",
      category: "Nature",
      rating: 4.6,
      image: "https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg",
      description: "Famous hill station known for tea gardens and Himalayan views.",
      highlights: ["Tea Gardens", "Himalayan Views", "Toy Train"],
      detailedDescription: "Darjeeling is a town in India's West Bengal state, in the Himalayan foothills. Once a summer resort for the British Raj elite, it remains the terminus of the narrow-gauge Darjeeling Himalayan Railway, or 'Toy Train,' running since 1881.",
      bestTimeToVisit: "March to May, October to December",
      entryFee: "Toy Train: ₹1,200-2,500",
      timings: "Various attraction timings",
      nearbyAttractions: ["Tiger Hill", "Batasia Loop", "Peace Pagoda"],
      howToReach: "Bagdogra Airport is 68 km away. New Jalpaiguri is the nearest major railway station.",
      tips: ["Wake up early for sunrise at Tiger Hill", "Take a ride on the famous Toy Train", "Visit tea estates and factories"],
      latitude: 27.0360,
      longitude: 88.2627
    }
  ]

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDestination, setSelectedDestination] = useState(null)

  const categories = ['All', 'Heritage', 'Nature', 'Beach', 'Adventure', 'Spiritual']

  const filteredDestinations = destinations.filter(destination => {
    const matchesCategory = selectedCategory === 'All' || destination.category === selectedCategory
    const matchesSearch = destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         destination.location.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const favoriteDestinations = destinations.filter(dest => favorites.includes(dest.id))

  const mainDestinations = onlyFavorites ? favoriteDestinations : filteredDestinations

  const handleExploreDestination = (destination) => {
    setSelectedDestination(destination)
    showNotification(`Exploring ${destination.name}...`)
  }

  const closeDestinationModal = () => {
    setSelectedDestination(null)
  }

  return (
    <div className="fade-in" style={{ padding: '40px 0', minHeight: '100vh' }}>
      <div className="container">
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ 
            fontSize: 'clamp(2rem, 4vw, 3rem)', 
            fontWeight: '800', 
            marginBottom: '16px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Welcome back, {user ? user.name : "Guest"}!
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
            Discover the incredible beauty and diversity of India. From ancient heritage sites to pristine beaches, 
            your next adventure awaits.
          </p>
        </div>

        {/* Search and Filters */}
        {!onlyFavorites && (
          <div style={{ marginBottom: '40px' }}>
            <div style={{ 
              display: 'flex', 
              gap: '20px', 
              alignItems: 'center', 
              flexWrap: 'wrap',
              marginBottom: '24px'
            }}>
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                style={{ 
                  flex: '1', 
                  minWidth: '300px',
                  maxWidth: '400px'
                }}
              />
            </div>

            <div style={{ 
              display: 'flex', 
              gap: '12px', 
              flexWrap: 'wrap',
              marginBottom: '24px'
            }}>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '8px 16px', fontSize: '14px' }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Favorites Section */}
        {!onlyFavorites && favorites.length > 0 && (
          <div style={{ marginBottom: '60px' }}>
            <h2 style={{ 
              fontSize: '2rem', 
              fontWeight: '700', 
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <Heart size={32} style={{ color: '#ff6b6b' }} />
              Your Favorites ({favorites.length})
            </h2>
            <div className="grid grid-3">
              {favoriteDestinations.slice(0, 3).map(destination => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  isFavorite={true}
                  onToggleFavorite={onToggleFavorite}
                  onExplore={handleExploreDestination}
                  showNotification={showNotification}
                />
              ))}
            </div>
          </div>
        )}

        {/* All Destinations or Only Favorites */}
        <div>
          <h2 style={{ 
            fontSize: '2rem', 
            fontWeight: '700', 
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <MapPin size={32} style={{ color: '#667eea' }} />
            {onlyFavorites ? 'Your Favorite Destinations' : 'Explore Destinations'}
            <span style={{ 
              background: '#667eea',
              color: 'white',
              borderRadius: '20px',
              padding: '4px 12px',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              {mainDestinations.length}
            </span>
          </h2>
          <div className="grid grid-3">
            {mainDestinations.map(destination => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                isFavorite={favorites.includes(destination.id)}
                onToggleFavorite={onToggleFavorite}
                onExplore={handleExploreDestination}
                showNotification={showNotification}
              />
            ))}
          </div>
          {mainDestinations.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: '60px 20px',
              color: '#666'
            }}>
              <MapPin size={64} style={{ opacity: 0.3, marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>No destinations found</h3>
              <p>{onlyFavorites ? 'You have not added any favorites yet.' : 'Try adjusting your search or filter criteria'}</p>
            </div>
          )}
        </div>
      </div>

      {/* Destination Detail Modal */}
      {selectedDestination && (
        <DestinationModal 
          destination={selectedDestination} 
          onClose={closeDestinationModal}
          isFavorite={favorites.includes(selectedDestination.id)}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </div>
  )
}

function DestinationCard({ destination, isFavorite, onToggleFavorite, onExplore, showNotification }) {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Heritage': return <Clock size={16} />
      case 'Nature': return <Mountain size={16} />
      case 'Beach': return <Camera size={16} />
      case 'Adventure': return <Mountain size={16} />
      case 'Spiritual': return <Users size={16} />
      default: return <MapPin size={16} />
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Heritage': return '#8B5CF6'
      case 'Nature': return '#10B981'
      case 'Beach': return '#06B6D4'
      case 'Adventure': return '#F59E0B'
      case 'Spiritual': return '#EF4444'
      default: return '#6B7280'
    }
  }

  return (
    <div className="card" style={{ overflow: 'hidden', position: 'relative' }}>
      <div style={{ 
        position: 'relative',
        height: '200px',
        marginBottom: '16px',
        borderRadius: '12px',
        overflow: 'hidden'
      }}>
        <img
          src={destination.image}
          alt={destination.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          background: getCategoryColor(destination.category),
          color: 'white',
          padding: '4px 8px',
          borderRadius: '6px',
          fontSize: '12px',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          {getCategoryIcon(destination.category)}
          {destination.category}
        </div>
        <button
          onClick={() => onToggleFavorite(destination.id)}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(255, 255, 255, 0.9)',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          <Heart 
            size={18} 
            style={{ 
              color: isFavorite ? '#ff6b6b' : '#666',
              fill: isFavorite ? '#ff6b6b' : 'none'
            }} 
          />
        </button>
      </div>

      <div>
        <h3 style={{ 
          fontSize: '1.25rem', 
          fontWeight: '700', 
          marginBottom: '8px',
          color: '#2d3748'
        }}>
          {destination.name}
        </h3>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px', 
          marginBottom: '12px',
          color: '#666'
        }}>
          <MapPin size={16} />
          <span style={{ fontSize: '14px' }}>{destination.location}</span>
        </div>

        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px', 
          marginBottom: '12px'
        }}>
          <Star size={16} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
          <span style={{ fontWeight: '600', color: '#2d3748' }}>{destination.rating}</span>
        </div>

        <p style={{ 
          color: '#666', 
          fontSize: '14px', 
          lineHeight: 1.5,
          marginBottom: '16px'
        }}>
          {destination.description}
        </p>

        <div style={{ marginBottom: '16px' }}>
          {destination.highlights.map((highlight, index) => (
            <span
              key={index}
              style={{
                display: 'inline-block',
                background: '#f7fafc',
                color: '#4a5568',
                padding: '4px 8px',
                borderRadius: '6px',
                fontSize: '12px',
                marginRight: '8px',
                marginBottom: '4px'
              }}
            >
              {highlight}
            </span>
          ))}
        </div>

        <button
          onClick={() => onExplore(destination)}
          className="btn btn-primary"
          style={{ width: '100%', fontSize: '14px' }}
        >
          Explore Now
        </button>

        {destination.latitude && destination.longitude && (
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${destination.latitude},${destination.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ width: '100%', fontSize: '14px', marginTop: 8 }}
          >
            <Navigation size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            Get Directions
          </a>
        )}
      </div>
    </div>
  )
}

function DestinationModal({ destination, onClose, isFavorite, onToggleFavorite }) {
  const [showSchedule, setShowSchedule] = useState(false);
  const [visitDate, setVisitDate] = useState("");
  const [visitNote, setVisitNote] = useState("");
  const [scheduled, setScheduled] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState({ card: '', expiry: '', cvv: '' });
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleSchedule = (e) => {
    e.preventDefault();
    setShowPayment(true);
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setPaymentSuccess(true);
    setScheduled(true);
    setShowSchedule(false);
    setShowPayment(false);
  };

  // Use a placeholder if image is missing
  const imageUrl = destination.image || "https://via.placeholder.com/800x300?text=No+Image";

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        maxWidth: '800px',
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{ position: 'relative', height: '300px', overflow: 'hidden' }}>
          <img
            src={imageUrl}
            alt={destination.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))'
          }} />
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'rgba(255, 255, 255, 0.9)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={20} />
          </button>
          <button
            onClick={() => onToggleFavorite(destination.id)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '70px',
              background: 'rgba(255, 255, 255, 0.9)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <Heart 
              size={20} 
              style={{ 
                color: isFavorite ? '#ff6b6b' : '#666',
                fill: isFavorite ? '#ff6b6b' : 'none'
              }} 
            />
          </button>
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            right: '20px',
            color: 'white'
          }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px' }}>
              {destination.name}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <MapPin size={20} />
              <span style={{ fontSize: '1.1rem' }}>{destination.location}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Star size={20} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
              <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>{destination.rating}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '32px' }}>
          {/* Schedule Visit Button */}
          <div style={{ marginBottom: '24px', textAlign: 'right' }}>
            <button
              className="btn btn-primary"
              style={{ fontSize: '14px', padding: '8px 20px' }}
              onClick={() => setShowSchedule(!showSchedule)}
            >
              {showSchedule ? 'Cancel' : 'Schedule Visit'}
            </button>
          </div>
          {/* Schedule Visit Form */}
          {showSchedule && !showPayment && (
            <form onSubmit={handleSchedule} style={{ marginBottom: '24px', background: '#f7fafc', padding: '16px', borderRadius: '8px' }}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ fontWeight: '600', marginRight: '8px' }}>Date:</label>
                <input type="date" value={visitDate} onChange={e => setVisitDate(e.target.value)} required />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ fontWeight: '600', marginRight: '8px' }}>Note:</label>
                <input type="text" value={visitNote} onChange={e => setVisitNote(e.target.value)} placeholder="Add a note (optional)" style={{ width: '60%' }} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ fontSize: '14px' }}>Continue to Payment</button>
            </form>
          )}
          {/* Payment Form */}
          {showPayment && !paymentSuccess && (
            <form onSubmit={handlePayment} style={{ marginBottom: '24px', background: '#f7fafc', padding: '16px', borderRadius: '8px' }}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ fontWeight: '600', marginRight: '8px' }}>Card Number:</label>
                <input type="text" value={paymentInfo.card} onChange={e => setPaymentInfo({ ...paymentInfo, card: e.target.value })} required maxLength={16} placeholder="1234 5678 9012 3456" />
              </div>
              <div style={{ marginBottom: '12px', display: 'flex', gap: '12px' }}>
                <div>
                  <label style={{ fontWeight: '600', marginRight: '8px' }}>Expiry:</label>
                  <input type="text" value={paymentInfo.expiry} onChange={e => setPaymentInfo({ ...paymentInfo, expiry: e.target.value })} required maxLength={5} placeholder="MM/YY" style={{ width: '70px' }} />
                </div>
                <div>
                  <label style={{ fontWeight: '600', marginRight: '8px' }}>CVV:</label>
                  <input type="password" value={paymentInfo.cvv} onChange={e => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })} required maxLength={3} placeholder="123" style={{ width: '60px' }} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ fontSize: '14px' }}>Pay & Schedule</button>
            </form>
          )}
          {/* Confirmation Message */}
          {scheduled && paymentSuccess && (
            <div style={{ marginBottom: '24px', color: '#10B981', fontWeight: '600' }}>
              Payment successful! Visit scheduled for {visitDate}{visitNote && `: ${visitNote}`}
            </div>
          )}
          {/* Description */}
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '16px' }}>
              About {destination.name}
            </h2>
            <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#4a5568' }}>
              {destination.detailedDescription}
            </p>
          </div>

          {/* Highlights */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '16px' }}>
              Highlights
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {destination.highlights.map((highlight, index) => (
                <span
                  key={index}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          {/* Travel Information Grid */}
          <div className="grid grid-2" style={{ gap: '24px', marginBottom: '32px' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Calendar size={20} style={{ color: '#667eea' }} />
                Best Time to Visit
              </h3>
              <p style={{ color: '#4a5568' }}>{destination.bestTimeToVisit}</p>
            </div>

            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={20} style={{ color: '#667eea' }} />
                Timings
              </h3>
              <p style={{ color: '#4a5568' }}>{destination.timings}</p>
            </div>

            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={20} style={{ color: '#667eea' }} />
                Entry Fee
              </h3>
              <p style={{ color: '#4a5568' }}>{destination.entryFee}</p>
            </div>

            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Navigation size={20} style={{ color: '#667eea' }} />
                How to Reach
              </h3>
              <p style={{ color: '#4a5568' }}>{destination.howToReach}</p>
            </div>
          </div>

          {/* Nearby Attractions */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '16px' }}>
              Nearby Attractions
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {destination.nearbyAttractions.map((attraction, index) => (
                <span
                  key={index}
                  style={{
                    background: '#f7fafc',
                    color: '#4a5568',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  {attraction}
                </span>
              ))}
            </div>
          </div>

          {/* Travel Tips */}
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '16px' }}>
              Travel Tips
            </h3>
            <ul style={{ paddingLeft: '20px', color: '#4a5568' }}>
              {destination.tips.map((tip, index) => (
                <li key={index} style={{ marginBottom: '8px', lineHeight: 1.5 }}>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {destination.latitude && destination.longitude && (
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${destination.latitude},${destination.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ width: '100%', fontSize: '16px', margin: '16px 0' }}
            >
              <Navigation size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Get Directions
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default HomePage