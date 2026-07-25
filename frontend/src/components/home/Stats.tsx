import { motion } from 'framer-motion';

export function Stats() {
  const stats = [
    { number: '[Ano]', label: 'Ano de Fundação' },
    { number: '[X]', label: 'Municípios em Conversa' },
    { number: '[X]', label: 'Parceiros Institucionais' },
    { number: '[X]', label: 'Projetos em Estruturação' },
  ];

  return (
    <section className="bg-green-900 py-16 text-white relative z-20 shadow-xl">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-green-800/50"
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
              }}
              className="flex flex-col items-center text-center px-4"
            >
              <div className="text-4xl md:text-5xl font-extrabold text-green-400 mb-2 drop-shadow-sm">
                {stat.number}
              </div>
              <div className="text-sm md:text-base font-medium text-green-50 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
