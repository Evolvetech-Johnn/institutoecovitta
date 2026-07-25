import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-green-50 to-white overflow-hidden py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:w-1/2 flex flex-col items-start text-left z-10"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6"
            >
              Inovação e <span className="text-green-700">Sustentabilidade</span> para Municípios Verdes
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-xl"
            >
              O Instituto EcoVitta, em parceria com o IBEDIS, desenvolve o Programa de 
              Estruturação Verde Municipal (PEVEM), transformando cidades em polos de 
              economia verde através de soluções integradas e instrumentos financeiros inovadores.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a href="#registration" className="px-8 py-3.5 bg-green-700 text-white text-center font-medium rounded-full shadow-lg hover:bg-green-800 hover:shadow-xl transform hover:-translate-y-1 transition-all">
                Cadastre-se
              </a>
              <a href="#about" className="px-8 py-3.5 bg-white text-green-700 text-center font-medium rounded-full shadow border border-green-100 hover:bg-green-50 hover:shadow-md transition-all">
                Saiba Mais
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="w-full md:w-1/2 relative flex justify-center z-10 mt-8 md:mt-0"
          >
            {/* Decoration blob behind image */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-green-100/50 rounded-full blur-3xl -z-10"></div>
            
            <motion.img 
              whileHover={{ scale: 1.05 }}
              src="/assets/logoecovita.png" 
              onError={(e) => { e.currentTarget.src = '/assets/logoecovita.jpeg' }}
              alt="Educação Ambiental" 
              className="w-full max-w-md object-contain drop-shadow-2xl transition-transform duration-500" 
              loading="lazy" 
            />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
