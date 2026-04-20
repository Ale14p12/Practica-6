import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';

const ReportView = ({ analysis }) => {
  if (!analysis) return null;

  const { summary, status, recommendations } = analysis;

  const statusIcons = {
    positive: <CheckCircle className="status-positive" size={20} />,
    caution: <AlertTriangle className="status-caution" size={20} />,
    critical: <AlertTriangle className="status-critical" size={20} />,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="analysis-section fade-in"
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.1rem' }}>Análisis Gerencial Automático</h3>
        <span className={`status-badge status-${status}`}>
          {status === 'positive' ? 'Saludable' : status === 'caution' ? 'Advertencia' : 'Crítico'}
        </span>
      </div>

      <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
        {summary}
      </p>

      <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Recomendaciones Estratégicas</h4>
      <div className="recommendation-list">
        {recommendations.map((rec, index) => (
          <motion.div
            key={index}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="recommendation-item"
          >
            <Info size={16} style={{ marginTop: '2px', color: 'var(--primary)', flexShrink: 0 }} />
            <span>{rec}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ReportView;
