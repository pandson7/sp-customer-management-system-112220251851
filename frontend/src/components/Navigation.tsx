import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <h1 className="nav-title">Customer Management</h1>
        <ul className="nav-links">
          <li>
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Customer List
            </Link>
          </li>
          <li>
            <Link 
              to="/create" 
              className={location.pathname === '/create' ? 'active' : ''}
            >
              Add Customer
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
