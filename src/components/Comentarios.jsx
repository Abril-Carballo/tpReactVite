const Comentarios = () => {
  return (
    <section style={{ backgroundColor: '#F9F5E8' }}>
      {/* Línea gris superior */}
      <div></div>

      <div className="flex justify-center py-16 relative">
        {/* Contenedor más chico */}
        <div className="flex items-center w-[70%] bg-white relative">
          {/* Imagen alineada al borde inferior */}
          <div className="absolute left-0 top-0 z-20">
            <div className="w-[400px] h-[400px] bg-[#d1bfa7] rounded-b-full overflow-hidden">
              <img
                src="./img/chicoEstrella.jpg"
                alt="About us"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute top-0 left-0 bg-[#00715F] text-white px-4 py-[6.5%] rounded-b-full flex items-center font-semibold text-sm font-poppins">
              <span>⭐5.0</span>
            </div>
          </div>
          <div className="ml-[45%] text-left p-8 pr-4 relative z-10 w-[50%]" >
            <p className="text-black text-lg font-poppins">
              "We're very happy that the challenge went well, and we're grateful
              that we have a partner in Charity Challenge whom we could trust to
              take the best possible care of our supporters."
            </p>
            <h3 className="text-2xl font-bold text-[#1A3A2D] mt-16 font-fraunces">Mustafa Kamal</h3>
            <span className="text-gray-500 text-sm font-poppins">CEO, Toogle</span>
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-6 ">
        <div className="flex items-center justify-center ">
          <button className="relative p-3 rounded-full bg-transparent group hover:bg-[#FDD65B]/40 transition-colors overflow-visible">
            <svg className="w-6 h-6 text-[#1A3A2D] relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M15 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="absolute -bottom-0 -left-0 w-6 h-6 border-2 border-[#FDD65B] border-r-transparent border-t-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none" />
          </button>
          <button className="relative p-3 rounded-full bg-transparent group hover:bg-[#FDD65B]/40 transition-colors overflow-visible">
            <svg className="w-6 h-6 text-[#1A3A2D] relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M9 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="absolute top-0 right-0 w-6 h-6 border-2 border-[#FDD65B] border-l-transparent border-b-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none" />
          </button>
        </div>
      </div>
      <div className="border-t border-gray-300 mt-20"></div>
    </section>
  );
};


export default Comentarios;
