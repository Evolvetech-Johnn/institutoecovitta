export function Newsletter() {
  return (
    <section className="py-20 bg-green-900 text-white relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-64 h-64 bg-green-800 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-green-800 rounded-full blur-3xl opacity-50"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Receba Nossas Novidades</h2>
          <p className="text-green-100 mb-10 text-lg">
            Fique por dentro dos nossos projetos e iniciativas ambientais
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Seu melhor e-mail" 
              required 
              className="flex-grow px-6 py-4 rounded-full text-gray-900 outline-none focus:ring-4 focus:ring-green-500/50 transition-all border-none"
            />
            <button 
              type="submit" 
              className="px-8 py-4 bg-green-500 hover:bg-green-400 text-green-950 font-bold rounded-full transition-colors whitespace-nowrap shadow-lg"
            >
              Inscrever-se
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
