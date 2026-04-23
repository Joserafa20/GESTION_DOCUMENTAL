import React from 'react';

const RadicacionEntrada = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-h2 text-h2 text-on-background mb-2">Radicación de Entrada</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Registre los datos del documento entrante según los lineamientos del AGN.</p>
        </div>
        {/* Real-time Preview Chip */}
        <div className="bg-primary-fixed border border-primary-fixed-dim rounded-DEFAULT p-3 flex items-center gap-3 shadow-sm shrink-0">
          <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
            <span className="notranslate material-symbols-outlined text-sm" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe9cf;' }}></span>
          </div>
          <div>
            <p className="font-label-sm text-label-sm text-on-primary-fixed-variant uppercase tracking-wider">Radicado Previsto</p>
            <p className="font-data-tabular text-data-tabular text-on-background font-bold">2023-EXT-004512</p>
          </div>
        </div>
      </div>

      {/* Form Layout */}
      <form className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left/Main Column: Form Sections */}
        <div className="xl:col-span-2 space-y-8">
          {/* Section 1: Datos del Remitente */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-sm">
            <h2 className="font-h3 text-h3 text-on-background mb-6 flex items-center gap-2 border-b border-surface-variant pb-3">
              <span className="notranslate material-symbols-outlined text-primary-container" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe55a;' }}></span>
              Datos del Remitente
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1 md:col-span-2">
                <label className="font-label-md text-label-md text-on-surface">Tipo de Remitente <span className="text-error">*</span></label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input defaultChecked className="text-primary-container focus:ring-primary-container" name="tipo_remitente" type="radio"/>
                    <span className="font-body-md text-body-md">Persona Natural</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input className="text-primary-container focus:ring-primary-container" name="tipo_remitente" type="radio"/>
                    <span className="font-body-md text-body-md">Persona Jurídica</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input className="text-primary-container focus:ring-primary-container" name="tipo_remitente" type="radio"/>
                    <span className="font-body-md text-body-md">Entidad Pública</span>
                  </label>
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="tipo_doc_id">Tipo de Documento ID <span className="text-error">*</span></label>
                <select className="w-full border border-outline-variant rounded-DEFAULT p-2.5 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container bg-white" id="tipo_doc_id">
                  <option value="cc">Cédula de Ciudadanía</option>
                  <option value="nit">NIT</option>
                  <option value="ce">Cédula de Extranjería</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="num_id">Número de Identificación <span className="text-error">*</span></label>
                <input className="w-full border border-outline-variant rounded-DEFAULT p-2.5 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container" id="num_id" placeholder="Ej. 1023456789" type="text"/>
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="nombre_remitente">Nombre Completo o Razón Social <span className="text-error">*</span></label>
                <input className="w-full border border-outline-variant rounded-DEFAULT p-2.5 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container" id="nombre_remitente" placeholder="Ej. Juan Pérez / Empresa S.A.S" type="text"/>
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="email">Correo Electrónico</label>
                <input className="w-full border border-outline-variant rounded-DEFAULT p-2.5 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container" id="email" placeholder="correo@ejemplo.com" type="email"/>
              </div>
            </div>
          </section>

          {/* Section 2: Datos del Documento */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-sm">
            <h2 className="font-h3 text-h3 text-on-background mb-6 flex items-center gap-2 border-b border-surface-variant pb-3">
              <span className="notranslate material-symbols-outlined text-primary-container" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe873;' }}></span>
              Datos del Documento
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="fecha_doc">Fecha del Documento <span className="text-error">*</span></label>
                <input className="w-full border border-outline-variant rounded-DEFAULT p-2.5 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container" id="fecha_doc" type="date"/>
              </div>
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="folios">Número de Folios <span className="text-error">*</span></label>
                <input className="w-full border border-outline-variant rounded-DEFAULT p-2.5 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container" id="folios" min="1" type="number" defaultValue="1"/>
              </div>
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="anexos">Número de Anexos</label>
                <input className="w-full border border-outline-variant rounded-DEFAULT p-2.5 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container" id="anexos" min="0" type="number" defaultValue="0"/>
              </div>
              <div className="space-y-1 md:col-span-3">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="tipo_doc">Tipo Documental (Serie/Subserie preliminar)</label>
                <select className="w-full border border-outline-variant rounded-DEFAULT p-2.5 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container bg-white" id="tipo_doc">
                  <option disabled value="">Seleccione una opción...</option>
                  <option value="peticion">Derecho de Petición</option>
                  <option value="tutela">Acción de Tutela</option>
                  <option value="queja">Queja o Reclamo</option>
                  <option value="comunicacion">Comunicación Oficial</option>
                  <option value="factura">Factura</option>
                </select>
              </div>
            </div>
          </section>

          {/* Section 3: Asunto */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-sm">
            <h2 className="font-h3 text-h3 text-on-background mb-6 flex items-center gap-2 border-b border-surface-variant pb-3">
              <span className="notranslate material-symbols-outlined text-primary-container" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe8d2;' }}></span>
              Asunto y Descripción
            </h2>
            <div className="space-y-6">
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="asunto">Asunto Breve <span className="text-error">*</span></label>
                <input className="w-full border border-outline-variant rounded-DEFAULT p-2.5 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container" id="asunto" placeholder="Resumen del tema del documento" type="text"/>
              </div>
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="descripcion">Descripción Detallada u Observaciones</label>
                <textarea className="w-full border border-outline-variant rounded-DEFAULT p-2.5 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container resize-y" id="descripcion" placeholder="Información adicional relevante..." rows="4"></textarea>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: File Upload & Actions */}
        <div className="space-y-8">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-sm sticky top-24">
            <h2 className="font-h3 text-h3 text-on-background mb-4 flex items-center gap-2">
              <span className="notranslate material-symbols-outlined text-primary-container" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe9fc;' }}></span>
              Archivo Digital
            </h2>
            <div className="border-2 border-dashed border-outline-variant hover:border-primary-container bg-surface-container-low hover:bg-primary-fixed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer group mb-6">
              <span className="notranslate material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary-container mb-3" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe2c3;' }}></span>
              <p className="font-label-md text-label-md text-on-surface mb-1">Arrastre y suelte el documento aquí</p>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-4">o haga clic para examinar</p>
              <p className="font-label-sm text-label-sm text-outline">Formatos: PDF, TIF, JPG. Max: 20MB</p>
              <input accept=".pdf,.tif,.tiff,.jpg,.jpeg" className="hidden" id="file-upload" type="file"/>
            </div>
            
            <div className="flex flex-col gap-3">
              <button className="w-full bg-primary-container text-on-primary font-label-md text-label-md py-3 px-4 rounded-DEFAULT hover:bg-primary transition-colors flex items-center justify-center gap-2 shadow-sm" type="button">
                <span className="notranslate material-symbols-outlined" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe163;' }}></span>
                Radicar Documento
              </button>
              <button className="w-full bg-surface text-primary-container border border-primary-container font-label-md text-label-md py-3 px-4 rounded-DEFAULT hover:bg-primary-fixed transition-colors" type="button">
                Cancelar
              </button>
            </div>
          </section>
        </div>
      </form>
    </div>
  );
};

export default RadicacionEntrada;
