import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Loading from '../components/Loading';

const AITherapy = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to the new voice therapy page
    navigate('/voice-therapy', { replace: true });
  }, [navigate]);

  return <Loading fullScreen message="Loading AI Therapy..." />;
};

export default AITherapy;
