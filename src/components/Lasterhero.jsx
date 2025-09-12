import React, { useState } from 'react';

// Componente Hero con Newsletter
const Lasterhero = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`¡Gracias por suscribirte con el email: ${email}!`);
    setEmail('');
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 to-emerald-800 overflow-hidden">
        
        <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 1000 400" preserveAspectRatio="none">
        {/* Panza izquierda (U invertida) */}
        <path 
            d="M200,400 
            Q300,280 400,400" 
            stroke="rgba(255,255,255,0.35)" 
            strokeWidth="8" 
            fill="none" 
            strokeLinecap="round"
        />

        {/* Panza derecha (U invertida, más alta) */}
        <path 
            d="M600,400 
            Q700,250 800,400" 
            stroke="rgba(255,255,255,0.35)" 
            strokeWidth="8" 
            fill="none" 
            strokeLinecap="round"
        />

        {/* Línea vertical con panza muy pronunciada izquierda */}
        <path 
            d="M350,0 
            C200,80 380,300 480,450" 
            stroke="rgba(255,255,255,0.35)" 
            strokeWidth="8" 
            fill="none" 
            strokeLinecap="round"
        />

        {/* Línea vertical con panza muy pronunciada derecha */}
        <path 
            d="M700,0 
            C450,120 800,200 900,400" 
            stroke="rgba(255,255,255,0.35)" 
            strokeWidth="8" 
            fill="none" 
            strokeLinecap="round"
        />
        </svg>


        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 flex items-center justify-between min-h-[400px]">
          <div className="max-w-2xl">
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-8 font-fraunces">
              Let's Help Other With<br />
              Your Charity
            </h1>
          </div>
          
          <button className="bg-yellow-400 hover:bg-yellow-500 text-emerald-800 font-bold py-4 px-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 text-lg font-poppins">
            Donate Now
          </button>
        </div>
      </section>

        {/* Newsletter Section */}
        <section className="bg-amber-50 py-16">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Newsletter Info + Form */}
                    <div className="lg:col-span-6">
                        <div className="grid grid-cols-1 gap-8">
                            {/* Newsletter Info */}
                            <div>
                                <h3 className="text-3xl font-bold text-gray-800 mb-4 font-fraunces">Newsletter</h3>
                                <p className="text-gray-600 text-base mb-6 font-poppins">
                                Subscribe to our newsletter to get more informations
                                </p>
                                
                                {/* Newsletter Form - Ahora debajo del texto */}
                                <div className="flex">
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="flex-1 px-5 py-4 bg-white text-base focus:outline-none"
                                        required
                                    />
                                    <button
                                        onClick={handleSubmit}
                                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold font-poppins px-8 py-4 border-2 border-emerald-600 transition-all duration-300"
                                    >
                                        Subscribe
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Espacio en blanco para centrar */}
                    <div className="lg:col-span-2"></div>

                    {/* Navigation Columns */}
                    <div className="lg:col-span-4 grid grid-cols-3 gap-6">
                        {/* Navigation */}
                        <div>
                        <h4 className="text-gray-800 font-bold mb-5 text-lg font-fraunces">Navigation</h4>
                        <ul className="space-y-3 font-poppins">
                            <li><a href="#home" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm">Home</a></li>
                            <li><a href="#campaign" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm">Campaign</a></li>
                            <li><a href="#team" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm">Team</a></li>
                        </ul>
                        </div>

                        {/* About Us */}
                        <div>
                        <h4 className="text-gray-800 font-bold mb-5 text-lg font-fraunces">About Us</h4>
                        <ul className="space-y-3 font-poppins">
                            <li><a href="#about" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm">About Us</a></li>
                            <li><a href="#contact" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm">Contact</a></li>
                            <li><a href="#address" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm">Address</a></li>
                        </ul>
                        </div>

                        {/* Help */}
                        <div>
                        <h4 className="text-gray-800 font-bold mb-5 text-lg font-fraunces">Help</h4>
                        <ul className="space-y-3 font-poppins">
                            <li><a href="#donor" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm">Donor Guide</a></li>
                            <li><a href="#faq" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm">FAQ</a></li>
                            <li><a href="#hiring" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm">We Are Hiring</a></li>
                            <li><a href="#returns" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm">Returns</a></li>
                        </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  );
};

export default Lasterhero;