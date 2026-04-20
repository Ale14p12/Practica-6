/**
 * Financial Calculation Engine
 * Logic for KPIs and Management Analysis
 */

export const calculateKPIs = (data) => {
  const { revenue, costs, expenses, assets, liabilities } = data;

  const netProfit = revenue - costs - expenses;
  const margin = revenue > 0 ? (netProfit / revenue) * 100 : 0;
  const roi = assets > 0 ? (netProfit / assets) * 100 : 0;
  const liquidity = liabilities > 0 ? assets / liabilities : assets;

  return {
    netProfit,
    margin,
    roi,
    liquidity,
  };
};

export const generateAnalysis = (data, kpis) => {
  const { netProfit, margin, roi, liquidity } = kpis;
  
  let summary = "";
  let status = "neutral"; // positive, caution, critical

  if (netProfit > 0 && margin > 15) {
    summary = "La empresa presenta un desempeño financiero sólido. El margen de beneficio indica una gestión eficiente de los recursos operativos.";
    status = "positive";
  } else if (netProfit > 0) {
    summary = "Se observa rentabilidad, aunque el margen es estrecho. Es recomendable revisar la estructura de costos operativos.";
    status = "caution";
  } else {
    summary = "Alerta: El ejercicio presenta pérdidas. Se requiere una revisión urgente de los costos y la estrategia de ingresos.";
    status = "critical";
  }

  const recommendations = [];
  if (liquidity < 1) {
    recommendations.push("Riesgo de Liquidez: Los pasivos superan a los activos circulantes. Considere renegociar deudas a corto plazo.");
  }
  if (roi < 5 && netProfit > 0) {
    recommendations.push("Baja Eficiencia de Activos: El retorno sobre la inversión es limitado. Se sugiere optimizar el uso de los activos fijos.");
  }
  if (margin > 20) {
    recommendations.push("Excelente Margen: Se recomienda reinvertir utilidades en expansión o modernización de equipos.");
  }

  return {
    summary,
    status,
    recommendations: recommendations.length > 0 ? recommendations : ["Mantener el monitoreo constante de los indicadores actuales."],
  };
};
