import React from 'react';
import { DollarSign, TrendingDown, Briefcase, Wallet, CreditCard } from 'lucide-react';

const FinancialForm = ({ data, onChange, onCalculate }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: parseFloat(value) || 0 });
  };

  const inputs = [
    { name: 'revenue', label: 'Ingresos Totales', icon: <DollarSign size={18} /> },
    { name: 'costs', label: 'Costos de Ventas', icon: <Briefcase size={18} /> },
    { name: 'expenses', label: 'Gastos Operativos', icon: <TrendingDown size={18} /> },
    { name: 'assets', label: 'Activos Totales', icon: <Wallet size={18} /> },
    { name: 'liabilities', label: 'Pasivos Totales', icon: <CreditCard size={18} /> },
  ];

  return (
    <div className="glass-card fade-in">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Datos Financieros</h2>
      <form onSubmit={(e) => { e.preventDefault(); onCalculate(); }}>
        {inputs.map((input) => (
          <div key={input.name} className="form-group">
            <label htmlFor={input.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {input.icon} {input.label}
            </label>
            <input
              type="number"
              id={input.name}
              name={input.name}
              value={data[input.name]}
              onChange={handleChange}
              placeholder="0.00"
            />
          </div>
        ))}
        <button type="submit" className="btn-primary">
          Calcular Indicadores
        </button>
      </form>
    </div>
  );
};

export default FinancialForm;
