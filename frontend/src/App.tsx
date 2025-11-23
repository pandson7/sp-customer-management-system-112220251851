import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import CustomerList from './components/CustomerList';
import CustomerForm from './components/CustomerForm';
import CustomerDetails from './components/CustomerDetails';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<CustomerList />} />
            <Route path="/create" element={<CustomerForm />} />
            <Route path="/edit/:customerId" element={<CustomerForm isEdit={true} />} />
            <Route path="/customer/:customerId" element={<CustomerDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
