import React from 'react';
import { motion } from 'framer-motion';
import { Target, PieChart, Activity, ShieldCheck } from 'lucide-react';

const KPICards = ({ kpis }) => {
  const formatCurrency = (val) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(val);
  const formatPercent = (val) => `${val.toFixed(2)}%`;

  const items = [
    { label: 'Utilidad Neta', value: formatCurrency(kpis.netProfit), icon: <Target className="text-primary" />, color: kpis.netProfit > 0 ? 'var(--success)' : 'var(--danger)' },
    { label: 'Margen de Ganancia', value: formatPercent(kpis.margin), icon: <PieChart />, color: kpis.margin > 15 ? 'var(--success)' : 'var(--warning)' },
    { label: 'ROI', value: formatPercent(kpis.roi), icon: <Activity />, color: kpis.roi > 10 ? 'var(--success)' : 'var(--warning)' },
    { label: 'Liquidez', value: kpis.liquidity.toFixed(2), icon: <ShieldCheck />, color: kpis.liquidity >= 1 ? 'var(--success)' : 'var(--danger)' },
  ];

  return (
    <div className="kpi-container">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="kpi-card"
        >
          <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
            {item.icon} {item.label}
          </div>
          <span className="kpi-value" style={{ color: item.color }}>
            {item.value}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default KPICards;
