import React, { useState } from 'react';
import { convertCurrency } from '../services/api';
import { Repeat } from 'lucide-react';
import "../styles/currency.css";

const CurrencyConverter = () => {
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleConvert = async (e) => {
    e.preventDefault();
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
    <div className="currency-converter-container">
      
      <div className="converter-card">
        <form onSubmit={handleConvert} className="currency-form">
          <div style={{display: 'flex', gap: '20px', alignItems: 'flex-end'}}>
            <div className="input-group">
              <label htmlFor="amount" className="currency-label">Montant</label>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="1"
                step="0.01"
                min="0"
                className="currency-input"
              />
            </div>
            <div className="input-group">
              <label htmlFor="from" className="currency-label">De</label>
              <select
                id="from"
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="currency-select"
              >
                {currencies.map(curr => <option key={curr} value={curr}>{curr}</option>)}
              </select>
            </div>
            <div className="input-group">
              <label htmlFor="to" className="currency-label">Vers</label>
              <select
                id="to"
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="currency-select"
              >
                {currencies.map(curr => <option key={curr} value={curr}>{curr}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" className="currency-button" disabled={loading}>
            {loading ? '...' : 'Convertir'}
          </button>
        </form>
      </div>

      {result !== null && (
        <div className="currency-result">
          <h3 className="result-title">Résultat</h3>
          <p className="result-text">{amount} {fromCurrency} = {result.toFixed(2)} {toCurrency}</p>
        </div>
      )}

      {error && (
        <div className="currency-result" style={{ backgroundColor: '#ffebee', borderColor: '#ffcdd2' }}>
          <h3 className="result-title" style={{ color: '#c62828' }}>Erreur</h3>
          <p className="result-text" style={{ color: '#c62828', fontSize: '16px' }}>{error}</p>
        </div>
      )}
    </div>
  );
};

export default CurrencyConverter;
