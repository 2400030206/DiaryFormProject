import React, { useState, useEffect } from 'react';
import Header from './Header';
import '../styles/App.css';

function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    address: {
      street: '',
      area: '',
      city: '',
      pincode: '',
      landmark: ''
    }
  });

  const [locationType, setLocationType] = useState('manual'); // 'current' or 'manual'
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');

  useEffect(() => {
    // Load profile from localStorage
    const savedProfile = JSON.parse(localStorage.getItem('userProfile'));
    if (savedProfile) {
      setProfile(savedProfile);
    }
    
    // Load location type
    const savedLocationType = localStorage.getItem('locationType');
    if (savedLocationType) {
      setLocationType(savedLocationType);
    }

    const savedLocation = JSON.parse(localStorage.getItem('currentLocation'));
    if (savedLocation) {
      setCurrentLocation(savedLocation);
    }
    
    // Set email from login
    const email = localStorage.getItem('userEmail');
    if (email) {
      setProfile(prev => ({ ...prev, email }));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      address: { ...prev.address, [name]: value }
    }));
  };

  const handleGetCurrentLocation = () => {
    setLoadingLocation(true);
    setLocationError('');

    if (!navigator.geolocation) {
      setLocationError('❌ Geolocation is not supported by your browser');
      setLoadingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const location = {
          latitude: latitude.toFixed(6),
          longitude: longitude.toFixed(6),
          timestamp: new Date().toLocaleString()
        };
        setCurrentLocation(location);
        localStorage.setItem('currentLocation', JSON.stringify(location));
        setLoadingLocation(false);
        setLocationError('');
        alert('✅ Location captured successfully!');
      },
      (error) => {
        setLoadingLocation(false);
        if (error.code === error.PERMISSION_DENIED) {
          setLocationError('❌ Location access denied. Please enable location permissions.');
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          setLocationError('❌ Location information is unavailable.');
        } else {
          setLocationError('❌ Error getting location. Try again.');
        }
      }
    );
  };

  const handleLocationTypeChange = (type) => {
    setLocationType(type);
    localStorage.setItem('locationType', type);
  };

  const handleSave = (e) => {
    e.preventDefault();
    
    if (locationType === 'manual') {
      if (!profile.address.street || !profile.address.area || !profile.address.city || !profile.address.pincode) {
        alert('⚠️ Please fill all address fields');
        return;
      }
    } else if (locationType === 'current') {
      if (!currentLocation) {
        alert('⚠️ Please capture your current location first');
        return;
      }
    }

    localStorage.setItem('userProfile', JSON.stringify(profile));
    localStorage.setItem('locationType', locationType);
    alert('✅ Profile saved successfully!');
  };

  return (
    <div>
      <Header />
      <div className="container profile-container">
        <h1>📋 My Profile</h1>
        <form onSubmit={handleSave} className="profile-form">
          <div className="form-section">
            <h2>Personal Information</h2>
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              required
            />

            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleInputChange}
              placeholder="your@email.com"
              required
              disabled
            />

            <label>Phone Number:</label>
            <input
              type="tel"
              name="phone"
              value={profile.phone}
              onChange={handleInputChange}
              placeholder="10-digit mobile number"
              pattern="[0-9]{10}"
              required
            />
          </div>

          <div className="form-section">
            <h2>📍 Delivery Location</h2>
            <div className="location-type-selector">
              <label>Select Location Method:</label>
              <div className="location-options">
                <button
                  type="button"
                  className={`location-btn ${locationType === 'current' ? 'active' : ''}`}
                  onClick={() => handleLocationTypeChange('current')}
                >
                  📍 Current Location (GPS)
                </button>
                <button
                  type="button"
                  className={`location-btn ${locationType === 'manual' ? 'active' : ''}`}
                  onClick={() => handleLocationTypeChange('manual')}
                >
                  🏠 Manual Address
                </button>
              </div>
            </div>

            {locationType === 'current' && (
              <div className="current-location-section">
                <button
                  type="button"
                  className="btn-get-location"
                  onClick={handleGetCurrentLocation}
                  disabled={loadingLocation}
                >
                  {loadingLocation ? '⏳ Getting Location...' : '📍 Get Current Location'}
                </button>
                
                {locationError && (
                  <div className="error-message">{locationError}</div>
                )}

                {currentLocation && (
                  <div className="location-display">
                    <p><strong>Latitude:</strong> {currentLocation.latitude}</p>
                    <p><strong>Longitude:</strong> {currentLocation.longitude}</p>
                    <p><small>Updated: {currentLocation.timestamp}</small></p>
                  </div>
                )}
              </div>
            )}

            {locationType === 'manual' && (
              <div className="manual-address-section">
            <label>Street / House No:</label>
            <input
              type="text"
              name="street"
              value={profile.address.street}
              onChange={handleAddressChange}
              placeholder="House no., Building name"
              required
            />

            <label>Area / Locality:</label>
            <input
              type="text"
              name="area"
              value={profile.address.area}
              onChange={handleAddressChange}
              placeholder="Area, Locality"
              required
            />

            <label>City:</label>
            <input
              type="text"
              name="city"
              value={profile.address.city}
              onChange={handleAddressChange}
              placeholder="City"
              required
            />

            <label>Pincode:</label>
            <input
              type="text"
              name="pincode"
              value={profile.address.pincode}
              onChange={handleAddressChange}
              placeholder="6-digit pincode"
              pattern="[0-9]{6}"
              required
            />

            <label>Landmark (Optional):</label>
            <input
              type="text"
              name="landmark"
              value={profile.address.landmark}
              onChange={handleAddressChange}
              placeholder="Nearby landmark"
            />
              </div>
            )}
          </div>

          <button type="submit" className="btn-save">💾 Save Profile</button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
