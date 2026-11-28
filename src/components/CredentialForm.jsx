import { use, useContext, useEffect, useState } from "react";
import './CredentialForm.css';
import { addCredentialApi } from "../services/api";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function CredentialForm({ onSubmit, user_id, credentialData, action }) {
    const navigate = useNavigate();
    const { deactivateAccount } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        title: "",
        username: "",
        password: "",
        url: "",
        notes: ""
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        console.log(action, credentialData);
        if (action === 'edit' || action === 'view') {
            setFormData(credentialData);
        } else {
            setFormData({
              title: "",
              username: "",
              password: "",
              url: "",
              notes: ""
          });
        }
    }, [action, credentialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const accessToken = localStorage.getItem('accessToken');
        const credentialData = {
            title: formData.title,
            username: formData.username,
            password: formData.password,
            url: formData.url,
            notes: formData.notes
        };
        const addedCredential = async () => {
            try {
                await addCredentialApi(accessToken, user_id, credentialData);
                toast.success('Credential added successfully');
                onSubmit(false);
            } catch (error) {
                if (error.status === 401 || error.status === 403) {
                    deactivateAccount();
                    navigate('/login');
                    toast.error('Session expired. Please login again.', {
                        duration: 3000,
                        position: 'bottom-center',
                    });
                }
            }
        };
        addedCredential();
    };

    return (
        <form className="credential-form" onSubmit={handleSubmit}>
            <h2>{action === 'edit' ? 'Edit Credential' : action === 'view' ? 'View Credential' : 'Add Credential'}</h2>

            <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                    className="form-input"
                    type="text"
                    name="title"
                    value={formData.title}
                    required
                    onChange={handleChange}
                    disabled={action === 'view'}
                />
                {errors.title && <p className="error">{errors.title}</p>}
            </div>

            <div className="form-group">
                <label className="form-label">Username *</label>
                <input
                    className="form-input"
                    type="text"
                    name="username"
                    value={formData.username}
                    required
                    onChange={handleChange}
                    disabled={action === 'view'}
                />
                {errors.username && <p className="error">{errors.username}</p>}
            </div>

            <div className="form-group">
                <label className="form-label">Password *</label>
                <input
                    className="form-input"
                    type={action === 'view' ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    disabled={action === 'view'}
                />
                {errors.password && <p className="error">{errors.password}</p>}
            </div>

            <div className="form-group">
                <label className="form-label">URL</label>
                <input
                    className="form-input"
                    type="url"
                    name="url"
                    value={formData.url}
                    onChange={handleChange}
                    disabled={action === 'view'}
                />
            </div>

            <div className="form-group">
                <label className="form-label">Notes</label>
                <input
                    className="form-input"
                    type="text"
                    name="notes"
                    rows="3"
                    value={formData.notes}
                    onChange={handleChange}
                    disabled={action === 'view'}
                />
            </div>

            {(action === 'add') && (
              <button className="save-button" type="submit">{action === 'edit' ? 'Update Credential' : 'Save Credential'}</button>
            )}
        </form>
    );
}

export default CredentialForm;
