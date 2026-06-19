import React, { useState, useEffect } from 'react';
import { fetchTruths } from './api';
import './TruthDareApp.css';

const TruthDareApp = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadMore = async () => {
    try {
      const result = await fetchTruths();
      setData([...data, result]);
    } catch (err) {
      alert('Erreur: ' + (err.message || 'Impossible de charger'));
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Load 5 truths on startup
        const results = [];
        for (let i = 0; i < 5; i++) {
          const result = await fetchTruths();
          results.push(result);
        }
        setData(results);
        setLoading(false);
      } catch (err) {
        // This won't happen now, but just in case
        setError('Erreur: ' + (err.message || 'Impossible de charger'));
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="container"><div className="loading">Chargement...</div></div>;
  }

  if (error) {
    return <div className="container"><div className="error">Erreur: {error}</div></div>;
  }

  return (
    <div className="container">
      <h1>Truth or Dare</h1>
      <div className="items-grid">
        {Array.isArray(data) && data.length > 0 ? (
          data.map((item, index) => (
            <div key={index} className="card">
              <div className="card-content">
                {typeof item === 'string' ? item : JSON.stringify(item)}
              </div>
            </div>
          ))
        ) : (
          <div className="card">
            <div className="card-content">
              {JSON.stringify(data, null, 2)}
            </div>
          </div>
        )}
      </div>
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button onClick={loadMore} className="load-btn">
          Charger plus
        </button>
      </div>
    </div>
  );
};

export default TruthDareApp;
