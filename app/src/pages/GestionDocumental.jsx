import React from 'react';

const GestionDocumental = () => {
  const documents = [
    { id: 'EXT-2023-00124', date: '24 Oct 2023', time: '09:45 AM', subject: 'Solicitud de permisos para evento en plaza pública', sender: 'Junta Acción Comunal Centro', receiver: 'Secretaría de Gobierno', status: 'En Revisión', statusColor: 'blue' },
    { id: 'INT-2023-04589', date: '23 Oct 2023', time: '16:20 PM', subject: 'Memorando asignación presupuestal Q4', sender: 'Secretaría de Hacienda', receiver: 'Todas las dependencias', status: 'Firmado/Final', statusColor: 'green' },
    { id: 'PET-2023-00892', date: '23 Oct 2023', time: '11:15 AM', subject: 'Derecho de petición estado pavimentación calle 4', sender: 'Carlos Mendoza (Ciudadano)', receiver: 'Secretaría de Infraestructura', status: 'Rechazado', statusColor: 'red' },
    { id: 'RES-2023-00045', date: '22 Oct 2023', time: '08:00 AM', subject: 'Resolución nombramiento contratistas noviembre', sender: 'Dirección de Talento Humano', receiver: 'Despacho Alcalde', status: 'Borrador', statusColor: 'gray' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-h2 text-primary font-bold">Gestión Documental</h2>
          <p className="text-on-surface-variant font-body-md mt-1">Listado general de radicados y expedientes en curso.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-outline text-on-surface font-label-md rounded hover:bg-surface-container-low transition-colors flex items-center gap-2">
            <span className="notranslate material-symbols-outlined" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe2c4;' }}></span>
            Exportar
          </button>
        </div>
      </div>

      <div className="flex gap-6 flex-1 items-start">
        {/* Filters Sidebar */}
        <aside className="w-64 bg-surface rounded-lg border border-[#E6E6E6] p-4 hidden lg:block sticky top-24 flex-shrink-0">
          <div className="flex items-center gap-2 mb-6 border-b border-[#E6E6E6] pb-3">
            <span className="notranslate material-symbols-outlined text-outline" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe152;' }}></span>
            <h3 className="font-label-md text-on-surface">Filtros Avanzados</h3>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block font-label-sm text-on-surface-variant mb-2 uppercase tracking-wider">Rango de Fechas</label>
              <div className="space-y-2">
                <input className="w-full bg-surface border border-[#E6E6E6] rounded px-3 py-2 text-data-tabular focus:ring-1 focus:ring-primary-container" type="date"/>
                <input className="w-full bg-surface border border-[#E6E6E6] rounded px-3 py-2 text-data-tabular focus:ring-1 focus:ring-primary-container" type="date"/>
              </div>
            </div>
            <div>
              <label className="block font-label-sm text-on-surface-variant mb-2 uppercase tracking-wider">Tipo Documental</label>
              <select className="w-full bg-surface border border-[#E6E6E6] rounded px-3 py-2 text-data-tabular">
                <option>Todos los tipos</option>
                <option>Resolución</option>
                <option>Derecho de Petición</option>
              </select>
            </div>
          </div>
          <button className="mt-8 w-full bg-surface-container-low text-on-surface py-2 rounded font-label-md hover:bg-surface-variant transition-colors">
            Limpiar Filtros
          </button>
        </aside>

        {/* Data Table */}
        <div className="flex-1 bg-surface rounded-lg border border-[#E6E6E6] flex flex-col overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E6E6E6] bg-surface flex justify-between items-center">
            <div className="relative w-1/3 min-w-[250px]">
              <span className="notranslate material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe8b6;' }}></span>
              <input className="w-full pl-9 pr-4 py-1.5 bg-surface-container-lowest border border-[#E6E6E6] rounded text-data-tabular" placeholder="Filtrar en esta tabla..." type="text"/>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant font-data-tabular">
              <span>Mostrando 1-10 de 1,245</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container-low border-b border-[#E6E6E6] font-label-md text-on-surface">
                <tr>
                  <th className="p-3">Radicado</th>
                  <th className="p-3">Fecha</th>
                  <th className="p-3">Asunto</th>
                  <th className="p-3">Remitente / Destinatario</th>
                  <th className="p-3">Estado</th>
                  <th className="p-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="font-data-tabular text-on-background divide-y divide-[#E6E6E6]">
                {documents.map((doc, idx) => (
                  <tr key={idx} className="hover:bg-surface-container-lowest transition-colors group">
                    <td className="p-3 font-medium text-primary-container">{doc.id}</td>
                    <td className="p-3 text-on-surface-variant text-sm">
                      {doc.date}<br/><span className="text-xs">{doc.time}</span>
                    </td>
                    <td className="p-3 max-w-xs truncate">{doc.subject}</td>
                    <td className="p-3">
                      <div className="text-sm font-medium">{doc.sender}</div>
                      <div className="text-xs text-on-surface-variant">→ {doc.receiver}</div>
                    </td>
                    <td className="p-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        doc.statusColor === 'blue' ? 'bg-blue-100 text-blue-800' :
                        doc.statusColor === 'green' ? 'bg-green-100 text-green-800' :
                        doc.statusColor === 'red' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-outline hover:text-primary-container rounded"><span className="notranslate material-symbols-outlined text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe8f4;' }}></span></button>
                        <button className="p-1.5 text-outline hover:text-primary-container rounded"><span className="notranslate material-symbols-outlined text-[20px]" translate="no">edit</span></button>
                        <button className="p-1.5 text-outline hover:text-primary-container rounded"><span className="notranslate material-symbols-outlined text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe889;' }}></span></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-[#E6E6E6] bg-surface flex items-center justify-between">
            <div className="font-data-tabular text-on-surface-variant text-sm">Página 1 de 125</div>
            <div className="flex gap-1">
              <button className="p-1 border border-[#E6E6E6] rounded disabled:opacity-50" disabled><span className="notranslate material-symbols-outlined" translate="no">chevron_left</span></button>
              <button className="w-8 h-8 flex items-center justify-center border border-primary-container bg-primary-container text-on-primary rounded font-label-md">1</button>
              <button className="w-8 h-8 flex items-center justify-center border border-[#E6E6E6] rounded font-label-md">2</button>
              <button className="p-1 border border-[#E6E6E6] rounded"><span className="notranslate material-symbols-outlined" translate="no">chevron_right</span></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GestionDocumental;
