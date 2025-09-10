const Comentarios = () => {
  return (
    <div className="bg-[#F9F4E8] py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Contenedor principal: imagen + rectángulo */}
        <div className="flex items-start justify-center gap-0 relative"> {/* items start es para alinear arriba */}
          
          {/* Imagen semicircular */}
          <div className="w-[400px] relative z-10">

            <div
              className="relative overflow-hidden"
              style={{
                borderRadius: "0 0 50% 50%",  // semicircular
                width: "100%",
                height: "400px",              // altura antes del semicirculo
              }}
            >
              <img
                src="./img/chicoEstrella.png"
                alt="Mustafa Kamal - smiling man with glasses and bow tie"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Texto */}
          <div className="w-[600px] bg-white p-10 flex flex-col justify-between relative -ml-20 z-0 pl-38">

            <blockquote className="text-gray-700 text-xl mb-8 leading-relaxed font-light">
              "We're very happy that the challenge went well, and we're grateful that we have a partner in Charity Challenge whom we could trust to take the best possible care of our supporters."
            </blockquote>

            <div className="mb-8">
              <h3 className="font-bold text-gray-800 text-xl mb-1">Mustafa Kamal</h3>
              <p className="text-gray-500 text-sm">Ceo, Toogle</p>
            </div>
          </div>
        </div>

        {/* Flechas debajo del rectángulo blanco */}
        <div className="flex justify-center mt-4">
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#FDD65B] transition-colors border border-gray-200">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#FDD65B] transition-colors border border-gray-200 ml-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Comentarios;
