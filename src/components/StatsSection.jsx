import React from 'react';

const StatsSection = () => {
  const stats = [
    { 
      image: "./img/emoji1.png",
      number: "985+", 
      label: "Donation Received" 
    },
    { 
      image: "./img/emoji2.png", // Actualiza con tu ruta
      number: "$10 M", 
      label: "Money Donated" 
    },
    { 
      image: "./img/emoji3.png", // Actualiza con tu ruta
      number: "12+", 
      label: "Active Campaigns" 
    },
    { 
      image: "./img/emoji4.png", // Actualiza con tu ruta
      number: "$60 M", 
      label: "Charity in last Year" 
    }
  ];

  return (
    <section className="py-14 -mt-16 relative" style={{ backgroundColor: '#00715D' }}>
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-4 gap-8 text-center text-white relative">
          {stats.map((stat, index) => (
            <div key={index} className="relative">
              
              {/* Rectángulos con semicírculos (alternados arriba/abajo) */}
              {index % 2 === 0 ? (
                <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-14 h-12 bg-green-900 opacity-60 rounded-b-full"></div>
              ) : (
                <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 w-14 h-12 bg-green-900 opacity-60 rounded-t-full"></div>
              )}
              
              {/* Contenedor horizontal con imagen y texto */}
              <div className="flex items-center space-x-4">
                {/* Imagen al lado izquierdo */}
                <img 
                  src={stat.image} 
                  alt={stat.label} 
                  className="w-16 h-16 object-cover"
                />
                
                {/* Números y texto al lado derecho */}
                <div className="text-left font-poppins">
                  <div className="text-3xl font-bold font-fraunces">{stat.number}</div>
                  <div className="text-sm opacity-90">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;