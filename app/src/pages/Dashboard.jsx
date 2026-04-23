import React from 'react';

const Dashboard = () => {
  const stats = [
    { label: 'Documentos Pendientes', value: '42', color: 'primary', icon: '&#xf1bb;', tag: 'Urgente' },
    { label: 'Vencidos', value: '12', color: 'error', icon: '&#xe002;' },
    { label: 'Por Firmar', value: '8', color: 'secondary', icon: '&#xe746;' },
    { label: 'Radicados Hoy', value: '124', color: 'tertiary', icon: '&#xe168;', change: '+15%' },
  ];

  const recentDocs = [
    { id: 'EXT-2023-01042', subject: 'Solicitud de licencia de construcción predio La Loma', sender: 'Juan Pérez Gómez', date: '24 Oct, 09:30 AM', urgent: false },
    { id: 'INT-2023-00512', subject: 'Memorando circular políticas de seguridad de la información', sender: 'Secretaría TIC', date: '23 Oct, 04:15 PM', urgent: false },
    { id: 'EXT-2023-01038', subject: 'Derecho de petición: Información presupuestal 2022', sender: 'Veeduría Ciudadana', date: '20 Oct, 11:00 AM', urgent: true },
    { id: 'RES-2023-00089', subject: 'Resolución nombramiento contratistas 2024', sender: 'Despacho Alcalde', date: '19 Oct, 02:45 PM', urgent: false },
    { id: 'EXT-2023-01021', subject: 'Factura electrónica de venta servicios públicos', sender: 'Empresa de Energía S.A.', date: '18 Oct, 08:15 AM', urgent: false },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Page Title */}
      <div>
        <h1 className="font-h2 text-h2 text-primary font-bold">Panel de Control</h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-1">Resumen de actividad y carga laboral actual.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-surface-container-lowest border border-[#E6E6E6] rounded-xl p-5 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden">
            {stat.color === 'error' && <div className="absolute top-0 right-0 w-16 h-16 bg-error/10 rounded-bl-full z-0"></div>}
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className={`p-2 rounded-lg ${
                stat.color === 'primary' ? 'bg-primary-fixed text-on-primary-fixed-variant' :
                stat.color === 'error' ? 'bg-error-container text-on-error-container' :
                stat.color === 'secondary' ? 'bg-secondary-fixed text-on-secondary-fixed-variant' :
                'bg-tertiary-fixed text-on-tertiary-fixed-variant'
              }`}>
                <span className="notranslate material-symbols-outlined" dangerouslySetInnerHTML={{ __html: stat.icon }} style={{ fontVariationSettings: "'FILL' 1" }} translate="no"></span>
              </div>
              {stat.tag && <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container px-2 py-1 rounded-full">{stat.tag}</span>}
              {stat.change && <span className="font-label-sm text-label-sm text-secondary bg-secondary-fixed px-2 py-1 rounded-full">{stat.change}</span>}
            </div>
            <div className="relative z-10">
              <h3 className={`font-h1 text-h1 ${stat.color === 'error' ? 'text-error' : 'text-on-surface'}`}>{stat.value}</h3>
              <p className="font-label-md text-label-md text-on-surface-variant">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Inbox Table */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex flex-wrap gap-3">
            <button className="bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low py-2 px-4 rounded-lg font-label-md text-label-md flex items-center gap-2 transition-colors">
              <span className="notranslate material-symbols-outlined text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe147;' }}></span>
              Nuevo Radicado
            </button>
            <button className="bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low py-2 px-4 rounded-lg font-label-md text-label-md flex items-center gap-2 transition-colors">
              <span className="notranslate material-symbols-outlined text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe2cc;' }}></span>
              Crear Expediente
            </button>
            <button className="bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low py-2 px-4 rounded-lg font-label-md text-label-md flex items-center gap-2 transition-colors ml-auto">
              <span className="notranslate material-symbols-outlined text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xf02f;' }}></span>
              Búsqueda Avanzada
            </button>
          </div>

          <div className="bg-surface-container-lowest border border-[#E6E6E6] rounded-xl overflow-hidden flex flex-col">
            <div className="p-4 border-b border-[#E6E6E6] flex justify-between items-center bg-surface-bright">
              <h2 className="font-h3 text-h3 text-on-surface">Bandeja de Entrada (Últimos 5)</h2>
              <button className="text-secondary font-label-md text-label-md hover:underline">Ver todos</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-[#E6E6E6]">
                    <th className="p-3 font-label-sm text-label-sm text-on-surface-variant whitespace-nowrap">Radicado</th>
                    <th className="p-3 font-label-sm text-label-sm text-on-surface-variant">Asunto</th>
                    <th className="p-3 font-label-sm text-label-sm text-on-surface-variant">Remitente</th>
                    <th className="p-3 font-label-sm text-label-sm text-on-surface-variant">Fecha</th>
                    <th className="p-3 font-label-sm text-label-sm text-on-surface-variant text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="font-data-tabular text-data-tabular">
                  {recentDocs.map((doc, idx) => (
                    <tr key={idx} className={`border-b border-[#E6E6E6] hover:bg-surface-container-lowest transition-colors group ${idx % 2 !== 0 ? 'bg-tertiary-fixed/10' : ''}`}>
                      <td className={`p-3 font-medium text-primary ${doc.urgent ? 'flex items-center gap-2' : ''}`}>
                        {doc.urgent && <span className="w-2 h-2 rounded-full bg-error inline-block"></span>}
                        {doc.id}
                      </td>
                      <td className="p-3 text-on-surface max-w-[200px] truncate">{doc.subject}</td>
                      <td className="p-3 text-on-surface-variant">{doc.sender}</td>
                      <td className={`p-3 whitespace-nowrap ${doc.urgent ? 'text-error' : 'text-on-surface-variant'}`}>{doc.date}</td>
                      <td className="p-3 text-right">
                        <button className="text-outline hover:text-primary transition-colors p-1">
                          <span className="notranslate material-symbols-outlined text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe8f4;' }}></span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Timeline & Chart */}
        <div className="flex flex-col gap-8">
          <div className="bg-surface-container-lowest border border-[#E6E6E6] rounded-xl p-5">
            <h3 className="font-h3 text-h3 text-on-surface mb-4">Rendimiento (Mes)</h3>
            <div className="h-[200px] flex items-end justify-between gap-2 border-b border-outline-variant pb-2 relative">
              {[40, 60, 80, 50, 30].map((h, idx) => (
                <div 
                  key={idx} 
                  className={`w-1/6 ${idx === 2 ? 'bg-primary' : 'bg-primary-fixed'} hover:opacity-80 transition-all rounded-t-sm relative group cursor-pointer`}
                  style={{ height: `${h}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-container-highest text-on-surface px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 pointer-events-none">
                    {h * 3}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 font-label-sm text-label-sm text-on-surface-variant">
              <span>Sem 1</span><span>Sem 2</span><span>Sem 3</span><span>Sem 4</span><span>Sem 5</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-[#E6E6E6] rounded-xl p-5 flex-1">
            <h3 className="font-h3 text-h3 text-on-surface mb-6">Actividad Reciente</h3>
            <div className="relative border-l border-outline-variant ml-3 space-y-6">
              <div className="relative pl-6">
                <div className="absolute -left-2.5 top-1 w-5 h-5 bg-secondary-fixed rounded-full border-2 border-surface-container-lowest flex items-center justify-center">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <p className="font-label-md text-label-md text-on-surface">Firma digital completada</p>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1 text-sm">Resolución RES-2023-00089 firmada exitosamente.</p>
                <span className="font-label-sm text-label-sm text-outline mt-2 block">Hace 10 min</span>
              </div>
              <div className="relative pl-6">
                <div className="absolute -left-2.5 top-1 w-5 h-5 bg-tertiary-fixed rounded-full border-2 border-surface-container-lowest flex items-center justify-center">
                  <div className="w-2 h-2 bg-tertiary rounded-full"></div>
                </div>
                <p className="font-label-md text-label-md text-on-surface">Documento asignado</p>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1 text-sm">Se te ha asignado el radicado EXT-2023-01042.</p>
                <span className="font-label-sm text-label-sm text-outline mt-2 block">Hace 45 min</span>
              </div>
            </div>
            <button className="w-full mt-6 text-center text-secondary font-label-md text-label-md hover:underline py-2">Ver historial completo</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
