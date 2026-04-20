import React, { useState, useEffect } from 'react';
import FinancialForm from './components/FinancialForm';
import KPICards from './components/KPICards';
import ReportView from './components/ReportView';
import { calculateKPIs, generateAnalysis } from './utils/financialEngine';
import { BarChart3, ShieldCheck } from 'lucide-react';

const App = () => {
  const [financialData, setFinancialData] = useState({
    revenue: 500000,
    costs: 200000,
    expenses: 150000,
    assets: 800000,
    liabilities: 300000,
  });

  const [kpis, setKpis] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  // Simulated API Call
  const handleCalculate = async () => {
    setLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const results = calculateKPIs(financialData);
    const report = generateAnalysis(financialData, results);
    
    setKpis(results);
    setAnalysis(report);
    setLoading(false);
  };

  // Initial calculation
  useEffect(() => {
    handleCalculate();
  }, []);

  return (
    <div className="app-container">
      <header>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <BarChart3 size={40} color="var(--primary)" />
          <h1>FinanzIA</h1>
        </div>
        <p className="subtitle">Sistema de Inteligencia Financiera y Análisis de KPIs</p>
      </header>

      <main className="dashboard-grid">
        <section>
          <FinancialForm 
            data={financialData} 
            onChange={setFinancialData} 
            onCalculate={handleCalculate} 
          />
        </section>

        <section>
          <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
              <ShieldCheck size={24} className="text-primary" style={{ color: 'var(--primary)' }} />
              <h2 style={{ fontSize: '1.25rem' }}>Dashboard de Resultados</h2>
            </div>

            {loading ? (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
                <div className="spinner"></div>
                <p style={{ color: 'var(--text-muted)' }}>Procesando datos financieros...</p>
              </div>
            ) : (
              <>
                {kpis && <KPICards kpis={kpis} />}
                {analysis && <ReportView analysis={analysis} />}
              </>
            )}
          </div>
        </section>
      </main>

      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        &copy; 2026 FinanzIA Dashboard - Premium Business Intelligence Tools
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .spinner {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(255,255,255,0.1);
          border-top-color: var(--primary);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .text-primary { color: var(--primary); }
      `}} />
    </div>
  );
};

export default App;
