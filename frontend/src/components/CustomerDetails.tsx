import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { apiService, Customer } from '../services/api';
import './CustomerDetails.css';

const CustomerDetails: React.FC = () => {
  const { customerId } = useParams<{ customerId: string }>();
  const navigate = useNavigate();
  
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (customerId) {
      loadCustomer();
    }
  }, [customerId]);

  const loadCustomer = async () => {
    if (!customerId) return;
    
    try {
      setLoading(true);
      const data = await apiService.getCustomer(customerId);
      setCustomer(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load customer');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!customerId) return;
    
    try {
      setDeleting(true);
      await apiService.deleteCustomer(customerId);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete customer');
      setShowDeleteConfirm(false);
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="customer-details">
        <div className="loading">Loading customer details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="customer-details">
        <div className="error">
          Error: {error}
          <button onClick={loadCustomer} className="retry-btn">Retry</button>
        </div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="customer-details">
        <div className="error">Customer not found</div>
      </div>
    );
  }

  return (
    <div className="customer-details">
      <div className="details-container">
        <div className="details-header">
          <h2>Customer Details</h2>
          <div className="header-actions">
            <Link to="/" className="back-btn">← Back to List</Link>
            <Link to={`/edit/${customer.customerId}`} className="edit-btn">Edit</Link>
            <button 
              onClick={() => setShowDeleteConfirm(true)} 
              className="delete-btn"
              disabled={deleting}
            >
              Delete
            </button>
          </div>
        </div>

        <div className="details-content">
          <div className="detail-group">
            <label>Name</label>
            <div className="detail-value">{customer.name}</div>
          </div>

          <div className="detail-group">
            <label>Email</label>
            <div className="detail-value">{customer.email}</div>
          </div>

          <div className="detail-group">
            <label>Phone</label>
            <div className="detail-value">{customer.phone || 'Not provided'}</div>
          </div>

          <div className="detail-group">
            <label>Address</label>
            <div className="detail-value">{customer.address || 'Not provided'}</div>
          </div>

          <div className="detail-group">
            <label>Registration Date</label>
            <div className="detail-value">{formatDate(customer.registrationDate)}</div>
          </div>

          <div className="detail-group">
            <label>Last Modified</label>
            <div className="detail-value">{formatDate(customer.lastModified)}</div>
          </div>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this customer?</p>
            <div className="customer-info">
              <strong>{customer.name}</strong><br />
              {customer.email}
            </div>
            <div className="modal-actions">
              <button 
                onClick={() => setShowDeleteConfirm(false)} 
                className="cancel-btn"
                disabled={deleting}
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete} 
                className="confirm-delete-btn"
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDetails;
