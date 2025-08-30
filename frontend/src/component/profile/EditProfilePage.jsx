import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../service/ApiService';

const EditProfilePage = () => {
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                setLoading(true);
                const response = await ApiService.getUserProfile();
                setUser(response.user);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUserProfile();
    }, []);

    const handleDeleteProfile = async () => {
        if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            return;
        }
        try {
            await ApiService.deleteUser(user.id);
            navigate('/signup');
        } catch (error) {
            setError(error.message);
        }
    };

    const handleBackToProfile = () => {
        navigate('/profile');
    };

    if (loading) {
        return (
            <div className="edit-profile-page">
                <div className="loading-container">
                    <p>Loading profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="edit-profile-page">
            <div className="edit-profile-container">
                <div className="edit-profile-header">
                    <h2>Edit Profile</h2>
                    <button className="back-button" onClick={handleBackToProfile}>
                        ← Back to Profile
                    </button>
                </div>
                
                {error && <div className="error-message">{error}</div>}
                
                {user && (
                    <div className="profile-details-card">
                        <div className="profile-info-section">
                            <h3>Profile Information</h3>
                            <div className="profile-field">
                                <label>Name:</label>
                                <span>{user.name}</span>
                            </div>
                            <div className="profile-field">
                                <label>Email:</label>
                                <span>{user.email}</span>
                            </div>
                            <div className="profile-field">
                                <label>Phone Number:</label>
                                <span>{user.phoneNumber}</span>
                            </div>
                        </div>
                        
                        <div className="profile-actions-section">
                            <div className="action-buttons">
                                <button className="edit-info-button" onClick={() => alert('Edit functionality coming soon!')}>
                                    Edit Information
                                </button>
                                <button className="delete-profile-button" onClick={handleDeleteProfile}>
                                    Delete Profile
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EditProfilePage;
