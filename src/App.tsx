import React from 'react';
import RegistrationForm from './components/RegistrationForm';

const App: React.FC = () => {
  return (
    <div style={{
      backgroundColor: '#f4f6f9',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <RegistrationForm />
    </div>
  );
};

export default App;