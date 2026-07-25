import { motion } from 'framer-motion';

export function Team() {
  const team = [
    {
      name: 'Wemersom Marinho da Gama',
      role: 'Diretor-Presidente',
      bio: 'Biografia em atualização.',
      initials: 'WM'
    },
    {
      name: '[Nome do Diretor]',
      role: 'Diretor(a)',
      bio: 'Biografia em atualização.',
      initials: 'ND'
    },
    {
      name: '[Nome do Diretor]',
      role: 'Diretor(a)',
      bio: 'Biografia em atualização.',
      initials: 'ND'
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Diretoria e Governança</h2>
          <p className="text-lg text-gray-500">
            Conheça as pessoas que lideram o Instituto Ecovitta com transparência e responsabilidade.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-green-200 hover:shadow-lg transition-all"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-green-700">{member.initials}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-green-700 font-medium text-sm mb-4">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
