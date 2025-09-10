import React from 'react';

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Lily gomez",
      role: "Founder",
      image: "./img/chica1.png",

    },
    {
      name: "Dm Lincoln",
      role: "Co-Founder",
      image: "./img/chico2.png",

    },
    {
      name: "Serena Mei",
      role: "Manager",
      image: "./img/chica3.png",
      
    },
    {
      name: "Abdel Latif",
      role: "Supervisor",
      image: "./img/chico4.png",

    }
  ];

  return (
    <>
      <section className="py-24 px-8" style={{ backgroundColor: '#F9F5E8' }}>
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold text-black mb-6">
              Our Team
            </h2>
            {/* Decorative line */}
            <div className="w-16 h-1 bg-black mx-auto"></div>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-4 gap-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                
                <div className="relative mx-auto mb-5 w-50 h-50">
                  {/* Photo */}
                  <div className="absolute inset-1rflow-hidden">
                    <img 
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                {/* Name and Role */}
                <h3 className="text-2xl font-bold text-black mb-2">
                  {member.name}
                </h3>
                <p className="text-gray-600 text-lg">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Línea gris inferior */}
      <div className="flex justify-center py-8" style={{ backgroundColor: '#F9F5E8' }}>
        <div className="w-4/5 h-0.5 bg-gray-300"></div>
      </div>
    </>
  );
};

export default TeamSection;