import React, { useEffect, useState, useContext } from 'react';
import { toast } from 'react-hot-toast';
import { GoArrowDown, GoArrowUp } from "react-icons/go";
import { useNavigate } from 'react-router-dom';
import { getUsersApi, getCurrentUserApi } from '../services/api';
import './dashboard.css'; // if you use a separate CSS file
import PopupModal from '../popups/SelfUserPopup';
import RegisterForm from '../components/RegisterForm';
import { AuthContext } from '../context/AuthContext.jsx';
import { AxiosError } from 'axios';

const Dashboard = () => {
  const { logout, authenticatedUser, deactivateAccount } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [showSelfUserPopup, setShowSelfUserPopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null)
  const [isDisable, setIsDisable] = useState(false)
  const [sortType, setSortType] = useState('asc')
  const [sortColumn, setSortColumn] = useState('id')
  const [sortedField, setSortedField] = useState('')
  const [showSearchBars, setShowSearchBars] = useState(false);
  const [searchFilters, setSearchFilters] = useState({});
  const navigate = useNavigate();

  // useEffect(() => {
  //   const token = localStorage.getItem('accessToken');
  //   console.log(authenticatedUser)
  //   if (token) {
  //     getUsersApi(token, sortColumn, sortType, searchFilters)
  //       .then(data => {
  //         console.log(data)
  //         setUsers(data)
  //       })
  //       .catch(err => {
  //         if (err) {
  //           console.log(err)
  //         } else {
  //           console.log('else')
  //           setUsers([])
  //         }
  //         if ((err.status === 401) || (err.status === 403)) {
  //           deactivateAccount()
  //           navigate('/login');
  //           toast.error('Session expired. Please login again.', {
  //             duration: 3000,
  //             position: 'bottom-center',
  //           });
  //         } else {
  //           setUsers([])
  //         }
  //       });
  //   }
  // }, [showSelfUserPopup, sortColumn, sortType, searchFilters]);

  useEffect(() => {
    const fetchUsers = async () => {
        const token = localStorage.getItem('accessToken');
        console.log(authenticatedUser);
        if (token) {
            try {
                const data = await getUsersApi(token, sortColumn, sortType, searchFilters);
                console.log(data);
                setUsers(data);
            } catch (err) {
                if (err instanceof AxiosError) {
                  if (err.message === 'Network Error') {
                    deactivateAccount();
                    navigate('/login');
                    toast.error('Session expired. Please login again.', {
                        duration: 3000,
                        position: 'bottom-center',
                    });
                  }
                }
                if ((err.status === 401) || (err.status === 403)) {
                    deactivateAccount();
                    navigate('/login');
                    toast.error('Session expired. Please login again.', {
                        duration: 3000,
                        position: 'bottom-center',
                    });
                } else {
                    setUsers([]);
                }
            }
        }
    };

    fetchUsers();
}, [showSelfUserPopup, sortColumn, sortType, searchFilters]);


  const handleSearchChange = (field, value) => {
    const filtered = Object.fromEntries(
      Object.entries(searchFilters).filter(([_, value]) => value.length > 1)
    );
    if (value) {
      filtered[field] = value;
    }
    console.log(filtered)
    setSearchFilters(filtered);
  };

  const sortUsers = (column) => {
    setSortColumn(column);
    setSortType(sortType === 'asc' ? 'desc' : 'asc');
    setSortedField(column);
  }

  return (
    <div className="dashboard-container">
      <h2>User Dashboard</h2>
      <div className="table-wrapper">
        {showSelfUserPopup && (
          <PopupModal onClose={() => setShowSelfUserPopup(false)}>
            <RegisterForm 
              action={'Update'} 
              userId={selectedUser.id} 
              user={selectedUser} 
              isDisable={isDisable} 
              title={selectedUser.username}
            />
          </PopupModal>
        )}
        <table className="user-table">
          <thead>
            <tr>
              <th>
                <div className="sort-container">
                  ID
                  {sortedField === 'id' ? (sortType === 'asc' ? <GoArrowUp className="sort-direction-up" /> : <GoArrowDown className="sort-direction-down" />) : ''}
                  <span onClick={() => sortUsers('id')}>↕️</span>
                </div>
              </th>
              <th>
                <div className="sort-container">
                  Username
                  {sortedField === 'username' ? (sortType === 'asc' ? <GoArrowUp className="sort-direction-up" /> : <GoArrowDown className="sort-direction-down" />) : ''}
                  <span onClick={() => sortUsers('username')}>↕️</span>
                </div>
              </th>
              <th>
                <div className="sort-container">
                  Email
                  {sortedField === 'email_id' ? (sortType === 'asc' ? <GoArrowUp className="sort-direction-up" /> : <GoArrowDown className="sort-direction-down" />) : ''}
                  <span onClick={() => sortUsers('email_id')}>↕️</span>
                </div>
              </th>
              <th>
                <div className="sort-container">
                  Name
                  {sortedField === 'name' ? (sortType === 'asc' ? <GoArrowUp className="sort-direction-up" /> : <GoArrowDown className="sort-direction-down" />) : ''}
                  <span onClick={() => sortUsers('name')}>↕️</span>
                </div>
              </th>
              <th>
                <div className="sort-container">
                  DOB
                  {sortedField === 'date_of_birth' ? (sortType === 'asc' ? <GoArrowUp className="sort-direction-up" /> : <GoArrowDown className="sort-direction-down" />) : ''}
                  <span onClick={() => sortUsers('date_of_birth')}>↕️</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map(user => (
                <tr key={user.id} onClick={() => {
                    setShowSelfUserPopup(true); 
                    setSelectedUser(user)
                    if (user.id != authenticatedUser.id) {
                      setIsDisable(true)
                    } else {
                      setIsDisable(false)
                    }
                }}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                  <td>{user.email_id}</td>
                  <td>{user.name}</td>
                  <td>{user.date_of_birth}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="loading-row">Loading users...</td>
              </tr>
            )}
          </tbody>  
        </table>
        <div className="search-row">
          <input
            type="text"
            placeholder="Search ID..."
            // value={searchFilters.id}
            onChange={(e) => handleSearchChange('id', e.target.value)}
            className="id-search-input"
          />
          <input
            type="text"
            placeholder="Search Username..."
            // value={searchFilters.username}
            onChange={(e) => handleSearchChange('username', e.target.value)}
            className="uname-search-input"
          />
          <input
            type="text"
            placeholder="Search Email..."
            // value={searchFilters.email}
            onChange={(e) => handleSearchChange('email_id', e.target.value)}
            className="email-search-input"
          />
            <input
              type="text"
              placeholder="Search Name..."
              // value={searchFilters.name}
              onChange={(e) => handleSearchChange('name', e.target.value)}
              className="name-search-input"
            />
          <input
            type="text"
            placeholder="Search DOB..."
            // value={searchFilters.dateOfBirth}
            onChange={(e) => handleSearchChange('date_of_birth', e.target.value)}
            className="dob-search-input"
          />
          {/* <button onClick={toggleSearchBars} className="search-toggle-btn">
            {showSearchBars ? 'Hide Search' : 'Show Search'}
          </button> */}
        </div>
        <div className="table-body-wrapper">
            <table className="table-body">
              <thead>
                <tr>
                  <th>
                    <div className="sort-container">
                      ID
                      {sortedField === 'id' ? (sortType === 'asc' ? <GoArrowUp className="sort-direction-up" /> : <GoArrowDown className="sort-direction-down" />) : ''}
                      <span onClick={() => sortUsers('id')}>↕️</span>
                    </div>
                  </th>
                  <th>
                    <div className="sort-container">
                      Username
                      {sortedField === 'username' ? (sortType === 'asc' ? <GoArrowUp className="sort-direction-up" /> : <GoArrowDown className="sort-direction-down" />) : ''}
                      <span onClick={() => sortUsers('username')}>↕️</span>
                    </div>
                  </th>
                  <th>
                    <div className="sort-container">
                      Email
                      {sortedField === 'email_id' ? (sortType === 'asc' ? <GoArrowUp className="sort-direction-up" /> : <GoArrowDown className="sort-direction-down" />) : ''}
                      <span onClick={() => sortUsers('email_id')}>↕️</span>
                    </div>
                  </th>
                  <th>
                    <div className="sort-container">
                      Name
                      {sortedField === 'name' ? (sortType === 'asc' ? <GoArrowUp className="sort-direction-up" /> : <GoArrowDown className="sort-direction-down" />) : ''}
                      <span onClick={() => sortUsers('name')}>↕️</span>
                    </div>
                  </th>
                  <th>
                    <div className="sort-container">
                      DOB
                      {sortedField === 'date_of_birth' ? (sortType === 'asc' ? <GoArrowUp className="sort-direction-up" /> : <GoArrowDown className="sort-direction-down" />) : ''}
                      <span onClick={() => sortUsers('date_of_birth')}>↕️</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map(user => (
                    <tr key={user.id} onClick={() => {
                        setShowSelfUserPopup(true); 
                        setSelectedUser(user)
                        console.log(user, authenticatedUser)
                        if (user.id != authenticatedUser.id) {
                          setIsDisable(true)
                        } else {
                          setIsDisable(false)
                        }
                    }}>
                      <td>{user.id}</td>
                      <td>{user.username}</td>
                      <td>{user.email_id}</td>
                      <td>{user.name}</td>
                      <td>{user.date_of_birth}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="loading-row">Loading users...</td>
                  </tr>
                )}
              </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
