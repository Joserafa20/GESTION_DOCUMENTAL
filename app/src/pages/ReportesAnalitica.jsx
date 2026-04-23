import React from 'react';

const ReportesAnalitica = () => {
  const kpis = [
    { label: 'Radicados Totales', value: '12,450', change: '+8.5%', trend: 'up', color: 'primary', icon: '&#xf031;' },
    { label: 'Tiempo Promedio', value: '4.2 días', change: '+1.2d', trend: 'down', color: 'secondary', icon: '&#xe425;' },
    { label: 'Eficiencia Firma', value: '92%', change: 'Óptimo', trend: 'neutral', color: 'tertiary', icon: '&#xe746;' },
    { label: 'Represados', value: '143', change: 'Atención', trend: 'down', color: 'error', icon: '&#xe002;' },
  ];

  const bars = [
    { label: 'Hacienda', value: 85, docs: '4,250' },
    { label: 'Gobierno', value: 60, docs: '3,100' },
    { label: 'Jurídica', value: 30, docs: '1,500' },
    { label: 'Planeación', value: 45, docs: '2,200' },
    { label: 'Salud', value: 15, docs: '800' },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-h2 text-h2 text-on-surface">Reportes y Analítica</h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">Soporte de decisiones basado en datos operativos.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Exportar:</span>
          <div className="flex bg-surface-container-low rounded-DEFAULT border border-outline-variant overflow-hidden">
            <button className="px-3 py-1.5 font-label-sm text-label-sm text-primary hover:bg-surface-variant transition-colors border-r border-outline-variant flex items-center gap-1">
              <span className="notranslate material-symbols-outlined text-[16px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe415;' }}></span> PDF
            </button>
            <button className="px-3 py-1.5 font-label-sm text-label-sm text-primary hover:bg-surface-variant transition-colors border-r border-outline-variant flex items-center gap-1">
              <span className="notranslate material-symbols-outlined text-[16px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe24f;' }}></span> Excel
            </button>
          </div>
        </div>
      </div>

      {/* Query Builder */}
      <div className="bg-surface rounded-xl border border-outline-variant p-5 shadow-sm">
        <h3 className="font-h3 text-h3 text-on-surface mb-4 flex items-center gap-2">
          <span className="notranslate material-symbols-outlined text-primary" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe429;' }}></span>
          Constructor de Consultas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2">Rango de Fechas</label>
            <div className="flex items-center gap-2">
              <input className="w-full px-3 py-2 border border-outline-variant rounded-DEFAULT bg-surface text-body-md" type="date" defaultValue="2023-09-01"/>
              <span className="text-on-surface-variant">-</span>
              <input className="w-full px-3 py-2 border border-outline-variant rounded-DEFAULT bg-surface text-body-md" type="date" defaultValue="2023-10-31"/>
            </div>
          </div>
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2">Dependencia</label>
            <select className="w-full px-3 py-2 border border-outline-variant rounded-DEFAULT bg-surface text-body-md">
              <option>Todas las Dependencias</option>
              <option>Secretaría de Gobierno</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full py-2 font-label-md text-label-md bg-primary text-on-primary rounded-DEFAULT hover:bg-primary/90 transition-colors">
              Generar Reporte
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-surface border border-outline-variant rounded-lg p-4 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <span className="font-label-md text-label-md text-on-surface-variant">{kpi.label}</span>
              <div className={`p-1.5 rounded-DEFAULT ${
                kpi.color === 'primary' ? 'bg-primary-fixed text-on-primary-fixed' :
                kpi.color === 'secondary' ? 'bg-secondary-fixed text-on-secondary-fixed' :
                kpi.color === 'error' ? 'bg-error-container text-on-error-container' :
                'bg-tertiary-fixed text-on-tertiary-fixed'
              }`}>
                <span className="notranslate material-symbols-outlined text-[20px]" dangerouslySetInnerHTML={{ __html: kpi.icon }} translate="no"></span>
              </div>
            </div>
            <div>
              <div className="font-h2 text-h2 text-on-surface">{kpi.value}</div>
              <div className={`flex items-center gap-1 mt-1 text-sm ${
                kpi.trend === 'up' ? 'text-green-600' : 
                kpi.trend === 'down' ? 'text-red-600' : 
                'text-green-600'
              }`}>
                <span className="notranslate material-symbols-outlined text-[16px]" dangerouslySetInnerHTML={{ __html: kpi.trend === 'up' ? '&#xe8e5;' : kpi.trend === 'down' ? '&#xe8e3;' : '&#xe86c;' }} translate="no">
                </span>
                <span className="font-medium">{kpi.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col h-[400px]">
          <h3 className="font-label-md text-label-md text-on-surface mb-4">Volumen de Documentos por Dependencia</h3>
          <div className="flex-1 relative border-b border-l border-outline-variant mt-4 flex items-end justify-around px-4">
            {bars.map((bar, idx) => (
              <div key={idx} className="w-12 bg-primary rounded-t-sm relative group cursor-pointer" style={{ height: `${bar.value}%` }}>
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {bar.docs} Docs
                </div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-on-surface-variant truncate w-16 text-center">
                  {bar.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col">
          <h3 className="font-label-md text-label-md text-on-surface mb-6">Cumplimiento Normativo (AGN)</h3>
          <div className="flex-1 flex flex-col justify-center items-center">
            <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-[12px] border-surface-variant mb-6">
              <div className="absolute w-full h-full rounded-full border-[12px] border-primary border-t-transparent border-l-transparent rotate-45"></div>
              <div className="text-center">
                <span className="block font-h3 text-h3 text-on-surface">85%</span>
                <span className="block text-xs text-on-surface-variant">Conforme</span>
              </div>
            </div>
            <ul className="w-full space-y-3 font-data-tabular">
              <li className="flex items-start gap-3">
                <span className="notranslate material-symbols-outlined text-[20px] text-green-600" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe86c;' }}></span>
                <span className="text-on-surface font-medium text-sm">Firma Digital (Ley 527)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="notranslate material-symbols-outlined text-[20px] text-yellow-600" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe002;' }}></span>
                <span className="text-on-surface font-medium text-sm">Clasificación TRD (85%)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportesAnalitica;
