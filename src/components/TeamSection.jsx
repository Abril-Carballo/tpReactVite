import React from 'react';

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Lily gomez",
      role: "Founder",
      image: "./img/chica1.png",
      circleColor: "#FDD65B" // Amarillo
    },
    {
      name: "Dm Lincoln",
      role: "Co-Founder",
      image: "/src/imagenes/dm-lincoln.jpg",
      circleColor: "#00715D" // Verde
    },
    {
      name: "Serena Mei",
      role: "Manager",
      image: "/src/imagenes/serena-mei.jpg",
      circleColor: "#FDD65B" // Amarillo
    },
    {
      name: "Abdel Latif",
      role: "Supervisor",
      image: "/src/imagenes/abdel-latif.jpg",
      circleColor: "#00715D" // Verde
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
            <div className="w-16 h-1 bg-gray-400 mx-auto"></div>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-4 gap-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                {/* Photo with colored circle background */}
                <div className="relative mx-auto mb-6 w-48 h-48">
                  {/* Colored circle background */}
                  <div 
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: member.circleColor }}
                  ></div>
                  
                  {/* Photo */}
                  <div className="absolute inset-4 rounded-full overflow-hidden">
                    <img 
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Decorative arcs */}
                  <div className="absolute -inset-2">
                    <svg className="w-full h-full" viewBox="0 0 200 200">
                      <path
                        d="M 30 60 A 80 80 0 0 1 60 30"
                        fill="none"
                        stroke={member.circleColor}
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 140 30 A 80 80 0 0 1 170 60"
                        fill="none"
                        stroke={member.circleColor}
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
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