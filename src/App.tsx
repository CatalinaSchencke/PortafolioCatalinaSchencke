import  { useState, useEffect } from 'react';

import { 
  FaLinkedin, 
  FaGithub, 
  FaInstagram, 
  FaFacebookF, 
  FaEnvelope,
  FaDownload,
  FaChevronDown,
  FaQuoteLeft
} from 'react-icons/fa';
import { 
  SiNextdotjs, 
  SiTailwindcss, 
  SiFlutter, 
  SiExpress, 
  SiStrapi, 
  SiSupabase,
  SiFigma,
  SiNodedotjs,
  SiPython
} from 'react-icons/si';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socialLinks = [
    { icon: FaLinkedin, label: 'LinkedIn', color: 'bg-blue-600 hover:bg-blue-700', username: '@catalina.schencke', iconColor: 'text-white' },
    { icon: FaGithub, label: 'GitHub', color: 'bg-gray-800 hover:bg-gray-900', username: '@CatalinaSchencke', iconColor: 'text-white' },
    { icon: SiFigma, label: 'Figma', color: 'bg-gray-800 hover:bg-gray-900', username: '@catalinafernand', iconColor: 'text-orange-500' },
    { icon: FaInstagram, label: 'Instagram', color: 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700', username: '@catalina.schencke', iconColor: 'text-white' },
    { icon: FaFacebookF, label: 'Facebook', color: 'bg-blue-500 hover:bg-blue-600', username: 'Catalina Schencke\nWeb & Diseño', iconColor: 'text-white' },
    { icon: FaEnvelope, label: 'Correo', color: 'bg-gray-600 hover:bg-gray-700', username: 'catalina.schencke.p\n@gmail.com', iconColor: 'text-white' }
  ];

  const techStack = [
    { icon: SiNextdotjs, name: 'Nuxt' },
    { icon: SiNextdotjs, name: 'Next.JS' },
    { icon: SiTailwindcss, name: 'tailwindcss' },
    { icon: SiNodedotjs, name: 'node' },
    { icon: SiFlutter, name: 'Flutter' },
    { icon: SiExpress, name: 'express.JS' },
    { icon: SiFigma, name: 'Figma' },
    { icon: SiStrapi, name: 'strapi' },
    { icon: SiSupabase, name: 'supabase' },
    { icon: SiPython, name: 'python' }
  ];

  return (
    <div 
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
      backgroundImage: 'url(/bg-hero.png)'
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 "></div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? ' backdrop-blur-md' : 'bg-transparent'
      }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
        <div className="text-2xl font-bold text-white">catalina.</div>
        
        <div className="hidden md:flex bg-white/10 backdrop-blur-md rounded-full px-2 py-1 border border-white/20">
          {['Inicio', 'Skills', 'Proyectos', 'Experiencia', 'Certificaciones', 'Contacto'].map((item) => (
          <button
            key={item}
            className="text-white/80 hover:text-white transition-colors duration-200 px-6 py-2 rounded-full hover:bg-white/10"
          >
            {item}
          </button>
          ))}
        </div>
        
        <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2 border border-white/20">
          <FaDownload size={16} />
          Descargar CV
        </button>
        </div>
      </div>
      </nav>

{/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-16 space-y-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="text-gray-200 text-lg font-medium">
                Hola, mi nombre es <span className="font-bold">Catalina Schencke</span>
              </div>
              
              <h1 className="text-4xl font-medium leading-tight text-white">
                Desarrolladora <span className="font-bold">Full Stack</span> con enfoque en <span className="font-bold">IA, UX e Innovación</span>
              </h1>
              
              <p className="text-lg text-gray-200 leading-relaxed max-w-lg">
                Combino tecnología, experiencia de usuario y visión de negocio para crear soluciones escalables.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2">
                <span>Ver mis trabajos</span>
                <div className="w-6 h-6 border-2 border-current rounded-full flex items-center justify-center">
                  <FaChevronDown size={12} className="transform rotate-[-90deg]" />
                </div>
              </button>
            </div>

            {/* Quote */}
            <div className="relative mt-12">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 relative max-w-md">
                <FaQuoteLeft className="text-blue-300 text-xl mb-3" />
                <p className="text-gray-200 text-base leading-relaxed">
                  La innovación no se trata solo de crear algo nuevo, sino de entender a las personas y sus necesidades.
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Character and Social */}
          <div className="relative h-full flex flex-col lg:flex-row justify-center lg:justify-center items-center gap-8">
            {/* Character */}
            <div className="w-100 h-full flex items-start mt-10 justify-start">
                <img 
                  src="/hero-pic.png" 
                  alt="Catalina Schencke" 
                  className="w-full h-96 object-contain"
                />
              </div>

            {/* Social Links */}
            <div className="order-1 lg:order-2 space-y-6">
              <div className="flex flex-row lg:flex-col gap-3 flex-wrap justify-center lg:justify-start max-w-sm lg:max-w-none">
                {socialLinks.map(({ icon: Icon, label, color, username, }) => (
                  <div key={label} className="group">
                    <button className={`${color} px-3 py-3 lg:px-4 lg:py-4 rounded-lg transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center gap-2 lg:gap-3 w-full lg:min-w-[200px]`}>
                      <div className="shadow-md flex-shrink-0">
                        <Icon className='text-white text-2xl' />
                      </div>
                      <div className="text-left text-white hidden lg:block">
                        <div className="font-semibold text-sm">{label}</div>
                        <div className="text-xs opacity-90 whitespace-pre-line">{username}</div>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
              {/* Scroll indicator */}
      <div className="">
      <div className="text-center flex gap-2">
        <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center animate-bounce">
        <FaChevronDown className="text-gray-300 " size={12} />
        </div>
        <div className="text-gray-300 text-sm">Siguiente Sección</div>
      </div>
      </div>
            </div>
          </div>
        </div>
      {/* Tech Stack */}
      <div className=" w-full max-w-11/12 mx-auto">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4">
        <div className="flex flex-wrap justify-center gap-6 items-center">
        {techStack.map(({ icon: Icon, name }) => (
          <div key={name} className="flex items-center gap-2 text-gray-200 hover:text-white transition-colors duration-200 text-sm">
          <Icon size={24} />
          <span className="font-medium hidden sm:block">{name}</span>
          </div>
        ))}
        </div>
      </div>
      </div>
      </div>
    </div>
  );
};

export default App;