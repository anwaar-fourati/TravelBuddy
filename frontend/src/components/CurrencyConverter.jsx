import React, { useState } from 'react';
import { convertCurrency } from '../services/api';
import { themeStyles } from '../styles/styles';

const cardStyle = {
  background: 'white',
  borderRadius: '16px',
  padding: '30px',
  boxShadow: '0 8px 30px rgba(0, 0, 0, 0.07)',
  border: '1px solid #E0F2F1',
};

const CurrencyConverter = () => {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleConvert = async (event) => {
    event.preventDefault();
    
    if (!amount || amount <= 0) {
      setError("Veuillez entrer un montant valide");
      return;
    }

    if (fromCurrency === toCurrency) {
      setError("Sélectionnez deux devises différentes");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await convertCurrency(parseFloat(amount), fromCurrency, toCurrency);
      setResult(response.data);
    } catch (err) {
      setError(err.message || "Erreur lors de la conversion");
    } finally {
      setLoading(false);
    }
  };

  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'CNY', 'TND', 'EGP', 'SAR', 'AED'];

  return (
    <>
      <div style={cardStyle}>
        <form onSubmit={handleConvert}>
          <div style={themeStyles.row}>
            {/* Montant */}
            <div style={{ ...themeStyles.inputGroup, minWidth: 300 }}>
              <label htmlFor="amount" style={themeStyles.label}>Montant</label>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Ex: 100"
                step="0.01"
                min="0"
                style={themeStyles.input}
              />
            </div>

            {/* Devise source */}
            <div style={themeStyles.inputGroup}>
              <label htmlFor="from" style={themeStyles.label}>De</label>
              <select
                id="from"
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                style={themeStyles.input}
              >
                {currencies.map(curr => (
                  <option key={curr} value={curr}>{curr}</option>
                ))}
              </select>
            </div>

            {/* Devise cible */}
            <div style={themeStyles.inputGroup}>
              <label htmlFor="to" style={themeStyles.label}>Vers</label>
              <select
                id="to"
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                style={themeStyles.input}
              >
                {currencies.map(curr => (
                  <option key={curr} value={curr}>{curr}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button type="submit" style={themeStyles.button} disabled={loading}>
              {loading ? 'Conversion...' : 'Convertir'}
            </button>
          </div>
        </form>
      </div>

      {/* Section des résultats */}
      <div style={{ marginTop: '50px' }}>
        {loading && <p style={{color: '#4DB6AC', fontWeight: 'bold'}}>Conversion en cours...</p>}
        
        {error && <p style={{ color: '#E57373' }}>{error}</p>}
        
        {result !== null && (
          <div style={{
            ...cardStyle,
            marginTop: 30,
            background: 'linear-gradient(135deg, #69c9f2ff 0%, #59a5a5ff 100%)',
            border: '2px solid #939cc3ff'
          }}>
            <h3 style={{ color: '#ffffff', margin: '0 0 15px 0', textAlign: 'center' }}>Résultat</h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffffff', margin: 0, textAlign: 'center' }}>
              {amount} {fromCurrency} = {result.toFixed(2)} {toCurrency}
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CurrencyConverter;
