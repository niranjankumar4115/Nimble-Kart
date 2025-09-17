import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from './auth-context';

function Profile() {
  const { user, updateProfile } = useContext(AuthContext);

  // Local state for form inputs initialized from user context
  const [name, setName] = useState(user?.name || '');
  const [dob, setDob] = useState(user?.dob || '');
  const [place, setPlace] = useState(user?.place || '');
  const [profileImage, setProfileImage] = useState(user?.profileImage || '');

  const [editing, setEditing] = useState(!(user?.name && user?.dob && user?.place && user?.profileImage));

  // Handle profile image upload & convert to base64 string
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !dob || !place || !profileImage) {
      alert('Please fill all fields and upload a profile photo');
      return;
    }
    updateProfile({ name, dob, place, profileImage });
    setEditing(false);
  };

  if (!user) {
    return <p>Please login to view profile.</p>;
  }

  return (
    <div className="container col-md-6 offset-md-3 mt-4">
      <h2>User Profile</h2>
      {editing ? (
        <form onSubmit={handleSubmit}>
            <div className="mb-3" style={{ position: 'relative', width: '150px' }}>
  <label htmlFor="profileImage" className="form-label d-block mb-2">Profile Photo</label>
  <input
    type="file"
    id="profileImage"
    accept="image/*"
    className="form-control"
    onChange={handleImageChange}
    style={{ display: 'none' }}
    required={!profileImage}
  />
  {profileImage && (
    <label htmlFor="profileImage" style={{ cursor: 'pointer' }}>
      <img
        src={profileImage}
        alt="Profile Preview"
        style={{
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '2px solid #1877F2', // Facebook blue border
          boxShadow: '0 0 5px rgba(24, 119, 242, 0.8)',
          display: 'block',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          right: 10,
          backgroundColor: '#1877F2',
          borderRadius: '50%',
          padding: '8px',
          boxShadow: '0 0 5px rgba(24, 119, 242, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '32px',
          height: '32px',
          color: 'white',
          fontSize: '18px',
          border: '2px solid white',
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="currentColor"
          className="bi bi-camera"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path d="M10.5 5a.5.5 0 0 1 .5.5v.636l.376.224A3.001 3.001 0 0 1 13 8a3 3 0 1 1-5.164 2.31L8.028 9a.5.5 0 0 1 .028-.036A1.5 1.5 0 0 1 10.5 5z"/>
          <path d="M14 4a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h2.5l1-1h5l1 1H14zM2 5v6h12V5H2z"/>
        </svg>
      </div>
    </label>
  )}
  {!profileImage && (
    <label
      htmlFor="profileImage"
      style={{
        display: 'inline-block',
        width: '150px',
        height: '150px',
        borderRadius: '50%',
        border: '2px dashed #0f0f0fff',
        cursor: 'pointer',
        textAlign: 'center',
        lineHeight: '150px',
        color: '#121213ff',
        fontWeight: 'bold',
      }}
    >
      Upload Photo
    </label>
  )}
</div>

          <div className="mb-3">
            <label htmlFor="profileName" className="form-label">Name</label>
            <input
              type="text"
              id="profileName"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="profileDob" className="form-label">Date of Birth</label>
            <input
              type="date"
              id="profileDob"
              className="form-control"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="profilePlace" className="form-label">Place</label>
            <input
              type="text"
              id="profilePlace"
              className="form-control"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              required
            />
          </div>
         
          <button type="submit" className="btn btn-dark">Save Profile</button>
        </form>
      ) : (
        <div>
          <img
            src={profileImage}
            alt="Profile"
            style={{ width: '150px', borderRadius: '100%' }}
          />
          <h4 className="mt-3">{name}</h4>
          <p><strong>Date of Birth:</strong> {dob}</p>
          <p><strong>Place:</strong> {place}</p>
          <button className="btn btn-secondary" onClick={() => setEditing(true)}>Edit Profile</button>
        </div>
      )}
    </div>
  );
}

export default Profile;
