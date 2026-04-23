import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login
    navigate('/dashboard');
  };

  return (
    <main className="flex-1 flex flex-col md:flex-row w-full h-screen">
      {/* Left Side: Branding / Background Image */}
      <div className="hidden md:flex md:w-1/2 lg:w-3/5 bg-primary relative items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            alt="Government Building" 
            className="w-full h-full object-cover opacity-30 mix-blend-multiply" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQBd5cfjfNI-tHYWfomvTjMyI49C8U51g8VvQwB_Vzlf3P8C0-_7AVqoS_LFVusvZt9n7jMogMlFBgsRGnTHBOfuzSzViHhtcyekbo7eLm96vzKCbn83IDunvsD4qf3wT-peBe387a5u_58cjIFFcalxLnapmtDOnf6O9G0GWcRUlTK1Mj0umIaXlEK8MaK7RnPk8phAdXGw3B6PwivHduzZvOfC32beHpTTizj9Cq04Tle_udXZ9bKjWwDU4ryt2NhpURJg8RBcs" 
          />
        </div>
        {/* Overlay Content */}
        <div className="relative z-10 px-12 lg:px-24 flex flex-col items-start max-w-3xl">
          <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20 mb-8 inline-block">
            <span className="material-symbols-outlined notranslate text-white text-[48px]" style={{ fontVariationSettings: "'FILL' 1" }} translate="no" dangerouslySetInnerHTML={{ __html: '&#xe84f;' }}></span>
          </div>
          <h1 className="font-h1 text-h1 text-white mb-6">
            Sistema de Gestión Documental
          </h1>
          <p className="font-body-lg text-body-lg text-inverse-primary max-w-xl">
            Plataforma institucional para la radicación, trazabilidad y gestión segura del acervo documental del municipio, garantizando transparencia y eficiencia administrativa.
          </p>
          <div className="mt-12 flex items-center gap-4 text-white/80">
            <span className="material-symbols-outlined notranslate text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe8e8;' }}></span>
            <span className="font-label-md text-label-md">Acceso Seguro Gubernamental</span>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full md:w-1/2 lg:w-2/5 bg-surface flex flex-col items-center justify-center p-6 sm:p-12 md:p-16 relative">
        <div className="w-full max-w-[420px] bg-surface-container-lowest p-8 rounded-xl border border-surface-variant shadow-sm relative z-10">
          {/* Logo & Header */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-4">
              <span className="notranslate material-symbols-outlined text-on-primary-fixed text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }} translate="no" dangerouslySetInnerHTML={{ __html: '&#xf83f;' }}></span>
            </div>
            <h2 className="font-h3 text-h3 text-on-background mb-2">Alcaldía Municipal</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Ingrese sus credenciales institucionales</p>
          </div>
          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="block font-label-md text-label-md text-on-surface" htmlFor="username">Usuario Institucional</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="notranslate material-symbols-outlined text-outline text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe7fd;' }}></span>
                </div>
                <input 
                  className="block w-full pl-10 pr-3 py-2 border border-outline-variant rounded-DEFAULT bg-surface text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-colors" 
                  id="username" 
                  name="username" 
                  placeholder="usuario@municipio.gov.co" 
                  required 
                  type="text" 
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="block font-label-md text-label-md text-on-surface" htmlFor="password">Contraseña</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="notranslate material-symbols-outlined text-outline text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe897;' }}></span>
                </div>
                <input 
                  className="block w-full pl-10 pr-10 py-2 border border-outline-variant rounded-DEFAULT bg-surface text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-colors" 
                  id="password" 
                  name="password" 
                  placeholder="••••••••" 
                  required 
                  type="password" 
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button className="text-outline hover:text-on-surface transition-colors focus:outline-none focus:ring-2 focus:ring-secondary rounded" type="button">
                    <span className="notranslate material-symbols-outlined text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe8f5;' }}></span>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input className="h-4 w-4 text-primary focus:ring-secondary border-outline-variant rounded" id="remember-me" name="remember-me" type="checkbox"/>
                <label className="ml-2 block font-body-md text-body-md text-on-surface-variant" htmlFor="remember-me">
                  Recordar usuario
                </label>
              </div>
              <div className="text-sm">
                <a className="font-label-md text-label-md text-primary hover:text-secondary hover:underline transition-colors px-1" href="#">
                  ¿Olvidó su contraseña?
                </a>
              </div>
            </div>
            <div>
              <button 
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-DEFAULT shadow-sm font-label-md text-label-md text-on-primary bg-primary hover:bg-secondary transition-colors items-center gap-2" 
                type="submit"
              >
                <span>Iniciar Sesión</span>
                <span className="notranslate material-symbols-outlined text-[20px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xea77;' }}></span>
              </button>
            </div>
          </form>
        </div>
        <div className="absolute bottom-6 w-full flex flex-col items-center justify-center space-y-4 px-6">
          <div className="flex space-x-4">
            <a className="font-label-sm text-label-sm text-outline hover:text-on-surface-variant transition-colors" href="#">Términos de Uso</a>
            <span className="text-outline-variant">•</span>
            <a className="font-label-sm text-label-sm text-outline hover:text-on-surface-variant transition-colors" href="#">Política de Privacidad</a>
            <span className="text-outline-variant">•</span>
            <a className="font-label-sm text-label-sm text-outline hover:text-on-surface-variant transition-colors" href="#">Soporte Técnico</a>
          </div>
          <div className="flex items-center gap-2 text-outline">
            <span className="notranslate material-symbols-outlined text-[16px]" translate="no" dangerouslySetInnerHTML={{ __html: '&#xeb6f;' }}></span>
            <span className="font-label-sm text-label-sm">GOV.CO</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
