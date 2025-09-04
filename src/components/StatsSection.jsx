import React from 'react';

const StatsSection = () => {
  const stats = [
    { 
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
          <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
          <path d="m22 21-3-3m0 0a5.5 5.5 0 1 0-7.78-7.78 5.5 5.5 0 0 0 7.78 7.78Z" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      number: "985+", 
      label: "Donation Received" 
    },
    { 
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      number: "$10 M", 
      label: "Money Donated" 
    },
    { 
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
          <path d="M7 10v12" stroke="currentColor" strokeWidth="2"/>
          <path d="M15 5.88 14 10l5.88-1-4-4z" stroke="currentColor" strokeWidth="2"/>
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      number: "12+", 
      label: "Active Campaigns" 
    },
    { 
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
          <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      number: "$60 M", 
      label: "Charity in last Year" 
    }
  ];

  return (
    <section className="py-14 -mt-6 relative" style={{ backgroundColor: '#00715D' }}>
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-4 gap-8 text-center text-white relative">
          {stats.map((stat, index) => (
            <div key={index} className="relative flex flex-col items-center">
              
              {/* Rectángulos con semicírculos (alternados arriba/abajo) */}
              {index % 2 === 0 ? (
                <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-14 h-12 bg-green-900 opacity-60 rounded-b-full"></div>
              ) : (
                <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 w-14 h-12 bg-green-900 opacity-60 rounded-t-full"></div>
              )}
              
              {/* Icono */}
              <div className="mb-2">{stat.icon}</div>
              
              {/* Números y texto */}
              <div className="text-2xl font-bold">{stat.number}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
