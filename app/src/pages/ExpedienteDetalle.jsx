import React from 'react';

const ExpedienteDetalle = () => {
  const documents = [
    { id: 'DOC-001', type: 'Estudio Previo', date: '15 Mar 2023', folios: '1 - 12' },
    { id: 'DOC-002', type: 'Resolución de Apertura', date: '20 Mar 2023', folios: '13 - 15' },
    { id: 'DOC-003', type: 'Pliego de Condiciones', date: '22 Mar 2023', folios: '16 - 84' },
    { id: 'DOC-004', type: 'Acta de Adjudicación', date: '10 Abr 2023', folios: '85 - 88' },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-label-sm font-label-sm text-on-surface-variant">
        <button className="hover:underline flex items-center gap-1">
          <span className="notranslate material-symbols-outlined text-[16px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe5c4;' }}></span> 
          Volver a Expedientes
        </button>
      </div>

      {/* File Metadata Header Card */}
      <section className="bg-surface rounded-xl border border-outline-variant p-6 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-h2 font-h2 text-on-background">EXP-2023-0894</h1>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary-fixed text-on-secondary-fixed">
                Abierto
              </span>
            </div>
            <h2 className="text-h3 font-h3 text-on-surface-variant">Contratos de Obra Pública - Sector Movilidad</h2>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 border border-outline-variant text-on-surface rounded-lg text-label-md font-label-md hover:bg-surface-container-low transition-colors">
              Transferencia Documental
            </button>
            <button className="px-4 py-2 border border-outline-variant text-on-surface rounded-lg text-label-md font-label-md hover:bg-surface-container-low transition-colors">
              Cerrar Expediente
            </button>
          </div>
        </div>
        {/* Metadata Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-outline-variant">
          <div>
            <p className="text-label-sm font-label-sm text-on-surface-variant mb-1">Clasificación TRD (Serie/Subserie)</p>
            <p className="text-body-md font-body-md text-on-background">300 - Contratos / 300.4 - Obra Pública</p>
          </div>
          <div>
            <p className="text-label-sm font-label-sm text-on-surface-variant mb-1">Fecha de Apertura</p>
            <p className="text-body-md font-body-md text-on-background">15 Mar 2023</p>
          </div>
          <div>
            <p className="text-label-sm font-label-sm text-on-surface-variant mb-1">Dependencia Responsable</p>
            <p className="text-body-md font-body-md text-on-background">Secretaría de Infraestructura</p>
          </div>
          <div>
            <p className="text-label-sm font-label-sm text-on-surface-variant mb-1">Custodio</p>
            <p className="text-body-md font-body-md text-on-background flex items-center gap-2">
              <span className="notranslate material-symbols-outlined text-[16px] text-primary" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe7fd;' }}></span>
              Maria G. Rodriguez
            </p>
          </div>
        </div>
      </section>

      {/* Two Column Layout: Documents & Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Documents List */}
        <div className="lg:col-span-2 bg-surface rounded-xl border border-outline-variant shadow-sm overflow-hidden">
          <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
            <h3 className="text-label-md font-label-md text-on-background">Documentos del Expediente (4)</h3>
            <button className="flex items-center gap-2 bg-primary text-on-primary py-2 px-4 rounded-lg font-label-md text-label-md hover:bg-primary transition-colors shadow-sm">
              <span className="notranslate material-symbols-outlined text-[18px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe9fc;' }}></span>
              Agregar Documento
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container-low text-label-sm font-label-sm text-on-surface-variant sticky top-0">
                <tr>
                  <th className="p-3 font-medium">N° Doc</th>
                  <th className="p-3 font-medium">Tipo Documental</th>
                  <th className="p-3 font-medium">Fecha Inclusión</th>
                  <th className="p-3 font-medium">Folios</th>
                  <th className="p-3 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="text-data-tabular font-data-tabular text-on-background">
                {documents.map((doc, idx) => (
                  <tr key={idx} className="border-b border-outline-variant hover:bg-surface-container-lowest transition-colors">
                    <td className="p-3">{doc.id}</td>
                    <td className="p-3 flex items-center gap-2">
                      <span className="notranslate material-symbols-outlined text-secondary text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe873;' }}></span>
                      {doc.type}
                    </td>
                    <td className="p-3">{doc.date}</td>
                    <td className="p-3">{doc.folios}</td>
                    <td className="p-3 text-right">
                      <button className="text-secondary hover:bg-secondary-fixed p-1 rounded transition-colors"><span className="notranslate material-symbols-outlined text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe8f4;' }}></span></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Timeline */}
        <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-4 h-full">
          <h3 className="text-label-md font-label-md text-on-background mb-4">Línea de Tiempo</h3>
          <div className="relative border-l-2 border-outline-variant ml-3 space-y-6 pb-4">
            <div className="relative pl-6">
              <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1.5 ring-4 ring-surface"></div>
              <div className="text-label-sm font-label-sm text-on-surface-variant mb-0.5">10 Abr 2023, 14:30</div>
              <div className="text-body-md font-body-md text-on-background">Documento agregado</div>
              <div className="text-data-tabular font-data-tabular text-on-surface-variant mt-1">Acta de Adjudicación por M. Rodriguez</div>
            </div>
            <div className="relative pl-6">
              <div className="absolute w-3 h-3 bg-secondary rounded-full -left-[7px] top-1.5 ring-4 ring-surface"></div>
              <div className="text-label-sm font-label-sm text-on-surface-variant mb-0.5">22 Mar 2023, 09:15</div>
              <div className="text-body-md font-body-md text-on-background">Documento agregado</div>
              <div className="text-data-tabular font-data-tabular text-on-surface-variant mt-1">Pliego de Condiciones por M. Rodriguez</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpedienteDetalle;
