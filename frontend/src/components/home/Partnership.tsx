import { Building2, Handshake, Globe2, Scale } from 'lucide-react';
import { motion } from 'framer-motion';

export function Partnership() {
  const partners = [
    {
      icon: <Handshake size={28} className="text-green-600" />,
      title: 'IBEDIS',
      description: 'Instituto Brasileiro de Educação e Desenvolvimento em Inovação Sustentável'
    },
    {
      icon: <Globe2 size={28} className="text-green-600" />,
      title: 'Green Credit Ecosystems',
      description: 'Gestão especializada do ecossistema de sustentabilidade municipal'
    },
    {
      icon: <Building2 size={28} className="text-green-600" />,
      title: 'Empresas ESG',
      description: 'Investidores de impacto e organismos internacionais parceiros'
    },
    {
      icon: <Scale size={28} className="text-green-600" />,
      title: 'Marco Legal',
      description: 'Benefícios fiscais para empresas investidoras em projetos certificados'
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Background Decorator */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-green-50 blur-3xl opacity-60"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Fundo Patrimonial e Parcerias</h2>
          <p className="text-lg text-gray-500">
            Sustentabilidade financeira garantida através de inovação e cooperação técnica
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12"
          >
            <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full transform translate-x-10 -translate-y-10"></div>
              
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                <Building2 size={32} className="text-white" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4">Fundo Patrimonial Municipal</h3>
              <p className="text-green-50 leading-relaxed mb-6">
                Criação de Fundos Patrimoniais com participação municipal, fundamentados na 
                Lei 13.800/2019, funcionando como mecanismo de financiamento permanente para 
                projetos de economia verde.
              </p>
              
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-sm">
                  Os municípios recebem contrapartida de pelo menos <strong className="text-white">10% dos recursos captados</strong> e <strong className="text-white">30% das receitas</strong> são reinvestidas localmente.
                </p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
            className="w-full lg:w-7/12"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {partners.map((partner, idx) => (
                <motion.div 
                  key={idx} 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="flex gap-4 p-6 rounded-2xl bg-gray-50 hover:bg-green-50 border border-gray-100 transition-colors"
                >
                  <div className="flex-shrink-0 mt-1">
                    {partner.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{partner.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{partner.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1, transition: { delay: 0.3 } }
              }}
              className="mt-12 bg-green-50 rounded-2xl p-8 border-l-4 border-green-600"
            >
              <blockquote className="text-lg italic text-gray-700 mb-4">
                "Nasce um ecossistema completo que permite às prefeituras não apenas implementar 
                projetos de sustentabilidade, mas também gerar receitas através deles. É uma 
                mudança de paradigma: a sustentabilidade deixa de ser apenas um custo para se 
                tornar uma fonte de recursos para o município."
              </blockquote>
              <cite className="text-sm font-bold text-green-800 block not-italic">
                — Wemersom Marinho da Gama, Diretor-Presidente do IBEDIS
              </cite>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
