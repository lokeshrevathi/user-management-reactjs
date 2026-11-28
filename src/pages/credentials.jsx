import React, { useContext, useState, useEffect, use } from 'react';
import { BsSearch } from "react-icons/bs";
import { useNavigate } from 'react-router-dom';
import './credentials.css';
import { getCredentialsApi, getCurrentUserApi } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import CredentialForm from '../components/CredentialForm';
import SelfUserPopup from '../popups/SelfUserPopup';

const Credentials = () => {

    const { authenticatedUser, deactivateAccount } = useContext(AuthContext);
    const [currentUser, setCurrentUser] = useState(null);
    const [credentials, setCredentials] = useState([]);
    const [credentialData, setCredentialData] = useState(null);
    const [searchFilters, setSearchFilters] = useState({});
    const [addCredentialPopup, setAddCredentialPopup] = useState(false);
    const [isFormEdit, setIsFormEdit] = useState(false);
    const [isFormView, setIsFormView] = useState(false);
    const navigate = useNavigate();
    useEffect(() => {
        const accessToken = localStorage.getItem('accessToken');
        const fetchCredentials = async () => {
            try {
              const data = await getCurrentUserApi(accessToken);
              setCurrentUser(data)
              const credentials = await getCredentialsApi(accessToken, data.id, searchFilters);
              setCredentials(credentials);
            } catch (err) {
              if (err.status === 401 || err.status === 403) {
                deactivateAccount();
                navigate('/login');
                toast.error('Session expired. Please login again.', {
                  duration: 3000,
                  position: 'bottom-center',
                });
              }
            }
        }
        fetchCredentials();
    }, [searchFilters, addCredentialPopup]);

    const handleSearchChange = (value) => {
        if (value) {
          setSearchFilters({ search: value });
        } else {
          setSearchFilters({});
        }
      };

    return (
        <div className="credentials-container">
            <div className="search-section">
                <div className="search-bar">
                    <BsSearch className="search-icon" />
                    <input 
                        className='credentials-search-input' 
                        type="text" 
                        placeholder="Search credentials" 
                        onChange={(e) => handleSearchChange(e.target.value)}
                    />
                </div>
            </div>
            
            <div className="header-section">
                <div className="header-content">
                    <h1>Credentials</h1>
                    <button className="add-button" onClick={() => setAddCredentialPopup(true)}>Add</button>
                </div>
                <p className="description">
                    Create, save and manage your credentials so that you can easily access your accounts.
                </p>
            </div>
            
            <div className="credentials-content">
                {credentials.length > 0 ? (
                    credentials.map((credential) => (
                        <div className='credentials-card' key={credential.id} onClick={() => {
                            setCredentialData(credential)
                            setIsFormEdit(true)
                            setAddCredentialPopup(true)
                            setIsFormView(true)
                            }}>
                            <div className="credential-icon">
                                <div className="icon-placeholder">
                                    {credential.title ? credential.title.split(' ').map(word => word.charAt(0).toUpperCase()).join('') : 'C'}
                                </div>
                            </div>
                            <div className="credential-info">
                                <span className="credential-title">{credential.title}</span>
                                {credential.username && (
                                    <span className="credential-username">{credential.username}</span>
                                )}
                            </div>
                            <div className="credential-arrow">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9 18L15 12L9 6" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="empty-state">
                        <p>No credentials saved yet</p>
                        <p>Add your first credential to get started</p>
                    </div>
                )}
            </div>
            {addCredentialPopup && (
                <SelfUserPopup 
                    onClose={() => {
                        setAddCredentialPopup(false)
                        setIsFormEdit(false)
                        setCredentialData(null)
                        setIsFormView(false)
                    }} 
                    // onSubmit={handleAddCredential}
                >
                    <CredentialForm onSubmit={setAddCredentialPopup} user_id={currentUser.id} action={isFormEdit ? isFormView ? 'view' : 'edit' : 'add'} credentialData={isFormEdit ? credentialData : null} />
                </SelfUserPopup>
            )}
        </div>
    )
}

export default Credentials;