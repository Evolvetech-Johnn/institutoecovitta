import { GraduationCap, Users, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export function AtuacaoSocial() {
  const frentes = [
    {
      icon: <GraduationCap size={40} className="text-green-600" />,
      title: 'Escola',
      description: 'Programas de educação ambiental voltados para formação de crianças e jovens nas escolas públicas e privadas.',
    },
    {
      icon: <Users size={40} className="text-green-600" />,
      title: 'Comunidade',
      description: 'Engajamento comunitário para práticas sustentáveis, hortas urbanas e conscientização sobre reciclagem.',
    },
    {
      icon: <ShieldAlert size={40} className="text-green-600" />,
      title: 'Resiliente',
      description: 'Ações de adaptação e mitigação climática, preparando comunidades para enfrentar desafios ambientais.',
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden" id="atuacao-social">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Atuação Social</h2>
          <p className="text-lg text-gray-500">
            Nossas três principais frentes de trabalho direto com a sociedade para promover um futuro mais verde.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {frentes.map((frente, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-green-50/50 rounded-3xl p-8 border border-green-100 hover:shadow-lg transition-all"
            >
              <div className="w-20 h-20 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6">
                {frente.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{frente.title}</h3>
              <p className="text-gray-600 leading-relaxed">{frente.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
