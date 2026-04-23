import React from 'react';

const TablasRetencion = () => {
  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Page Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-h2 text-h2 text-on-background mb-1">Tablas de Retención Documental</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Consulta y gestión de la estructura documental institucional, tiempos de retención y disposición final.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-outline text-on-surface font-label-md text-label-md rounded-lg hover:bg-surface-container transition-colors flex items-center gap-2">
            <span className="notranslate material-symbols-outlined text-lg" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe2c4;' }}></span>
            Exportar TRD
          </button>
        </div>
      </div>

      {/* Main Layout Grid (Bento Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-[600px]">
        {/* Left Pane: Hierarchical Tree */}
        <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl flex flex-col shadow-sm">
          {/* Tree Header & Filter */}
          <div className="p-4 border-b border-outline-variant bg-surface-container-low/50 rounded-t-xl">
            <h3 className="font-h3 text-h3 text-on-background mb-3">Estructura Organizacional</h3>
            <div className="relative">
              <span className="notranslate material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe152;' }}></span>
              <input className="w-full h-9 pl-9 pr-3 bg-surface border border-outline-variant rounded-md text-label-sm font-label-sm text-on-surface focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-shadow" placeholder="Filtrar secciones o series..." type="text"/>
            </div>
          </div>
          {/* Tree Content */}
          <div className="flex-1 overflow-y-auto p-2">
            <ul className="font-label-md text-label-md text-on-surface">
              <li className="mb-1">
                <button className="w-full flex items-center gap-2 px-2 py-1.5 hover:bg-surface-container rounded-md transition-colors text-left">
                  <span className="notranslate material-symbols-outlined text-outline text-lg transition-transform -rotate-90" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe5c5;' }}></span>
                  <span className="notranslate material-symbols-outlined text-tertiary-container text-lg" style={{ fontVariationSettings: "'FILL' 1" }} translate="no" dangerouslySetInnerHTML={{ __html: '&#xe84f;' }}></span>
                  <span>100 - Despacho del Alcalde</span>
                </button>
              </li>
              <li className="mb-1">
                <button className="w-full flex items-center gap-2 px-2 py-1.5 bg-surface-container-low rounded-md transition-colors text-left font-bold">
                  <span className="notranslate material-symbols-outlined text-on-surface text-lg" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe5c5;' }}></span>
                  <span className="notranslate material-symbols-outlined text-tertiary-container text-lg" style={{ fontVariationSettings: "'FILL' 1" }} translate="no" dangerouslySetInnerHTML={{ __html: '&#xe84f;' }}></span>
                  <span>110 - Secretaría de Gobierno</span>
                </button>
                <ul className="pl-6 mt-1 space-y-1">
                  <li>
                    <button className="w-full flex items-center gap-2 px-2 py-1.5 hover:bg-surface-container rounded-md transition-colors text-left text-on-surface-variant font-body-md">
                      <span className="notranslate material-symbols-outlined text-outline text-lg -rotate-90" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe5c5;' }}></span>
                      <span className="notranslate material-symbols-outlined text-outline text-lg" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe2c7;' }}></span>
                      <span>110.01 - Actas</span>
                    </button>
                  </li>
                  <li>
                    <button className="w-full flex items-center gap-2 px-2 py-1.5 bg-secondary-fixed text-on-secondary-fixed rounded-md transition-colors text-left font-label-md border border-secondary/20">
                      <div className="w-4 flex justify-center"><div className="w-2 h-2 rounded-full bg-secondary"></div></div>
                      <span>110.03.02 - Resoluciones Sancionatorias</span>
                    </button>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Pane: Detail View */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl flex flex-col shadow-sm">
          <div className="p-6 border-b border-outline-variant flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 text-label-sm font-label-sm text-secondary mb-2">
                <span className="px-2 py-0.5 bg-secondary-fixed rounded-sm">Subserie</span>
                <span className="text-outline-variant">•</span>
                <span className="text-on-surface-variant">Dependencia: 110 - Secretaría de Gobierno</span>
              </div>
              <h2 className="font-h3 text-h3 text-on-background">110.03.02 - Resoluciones Sancionatorias</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-2xl">Actos administrativos mediante los cuales se imponen sanciones a ciudadanos o establecimientos comerciales por infracciones a la normativa municipal, previo proceso contravencional.</p>
            </div>
            <div className="flex gap-2">
              <button className="w-9 h-9 flex items-center justify-center border border-outline-variant rounded hover:bg-surface-container transition-colors text-on-surface-variant" title="Historial de Cambios">
                <span className="notranslate material-symbols-outlined text-lg" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe889;' }}></span>
              </button>
            </div>
          </div>
          <div className="p-6 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-surface border border-outline-variant rounded-lg p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="notranslate material-symbols-outlined text-primary-container" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe8b5;' }}></span>
                  <h4 className="font-label-md text-label-md text-on-surface">Retención (Años)</h4>
                </div>
                <div className="flex gap-8">
                  <div>
                    <div className="font-h2 text-h2 text-primary">5</div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wide mt-1">Archivo de Gestión</div>
                  </div>
                  <div className="w-px bg-outline-variant self-stretch"></div>
                  <div>
                    <div className="font-h2 text-h2 text-primary">15</div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wide mt-1">Archivo Central</div>
                  </div>
                </div>
              </div>
              <div className="bg-surface border border-outline-variant rounded-lg p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="notranslate material-symbols-outlined text-primary-container" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe862;' }}></span>
                  <h4 className="font-label-md text-label-md text-on-surface">Disposición Final</h4>
                </div>
                <div className="flex justify-between items-center py-2">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 rounded bg-secondary text-on-secondary flex items-center justify-center font-label-md text-label-md ring-2 ring-secondary/30 ring-offset-1 shrink-0">M</div>
                    <div className="font-label-sm text-label-sm text-secondary font-bold whitespace-nowrap">Microfilmación</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-8">
              <h4 className="font-label-md text-label-md text-on-background border-b border-outline-variant pb-2 mb-4 flex items-center gap-2">
                <span className="notranslate material-symbols-outlined text-outline text-lg" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe90e;' }}></span>
                Procedimiento
              </h4>
              <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4 font-body-md text-on-surface-variant leading-relaxed">
                <p className="mb-3">Una vez cumplido el tiempo de retención en el Archivo Central (15 años), se procederá a su <strong className="text-on-surface">Microfilmación y/o Digitalización certificada</strong> para garantizar su preservación a largo plazo debido a su valor jurídico e histórico para el municipio.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TablasRetencion;
