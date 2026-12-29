import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const GoogleCallback = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { handleOAuthLogin } = useApp();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    if (token) {
      handleOAuthLogin(token);
      // Redirect based on role (this would ideally be based on JWT payload)
      // For now we'll assume customer or profile choice
      navigate('/');
    } else {
      navigate('/auth?error=true');
    }
  }, [location, navigate, handleOAuthLogin]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="space-y-4 text-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
        <h2 className="text-2xl font-display font-bold">Authenticating with Google...</h2>
        <p className="text-on-surface-variant">Please wait mientras secure access.</p>
      </div>
    </div>
  );
};

export default GoogleCallback;
