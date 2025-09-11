import React from 'react';

const TeamSection = () => {
  const teamMembers = [
    { name: "Lily Gomez", role: "Founder", image: "./img/chica1.png" },
    { name: "Dm Lincoln", role: "Co-Founder", image: "./img/chico2.png" },
    { name: "Serena Mei", role: "Manager", image: "./img/chica3.png" },
    { name: "Abdel Latif", role: "Supervisor", image: "./img/chico4.png" }
  ];

  return (
    <>
      <section className="py-24 px-8" style={{ backgroundColor: '#F9F5E8' }}>
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <div className="text-center mb-16">
            <h2 className="text-7xl font-bold text-black mb-6 font-fraunces">
              Our Team
            </h2>
            <div className="w-16 h-0.5 bg-black mx-auto"></div>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-4 justify-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                {/* Photo */}
                <div className="w-54 h-54 mb-4 overflow-hidden">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Name and Role */}
                <h3 className="text-2xl font-bold text-black mb-1 font-fraunces">
                  {member.name}
                </h3>
                <p className="text-gray-600 text-lg font-poppins">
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
