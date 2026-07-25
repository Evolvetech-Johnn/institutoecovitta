import { motion } from 'framer-motion';
import { Landmark, Trophy, HeartHandshake, Briefcase } from 'lucide-react';

export function Empresas() {
  const beneficios = [
    {
      icon: <Landmark size={32} className="text-green-700" />,
      title: 'Lei Rouanet',
      description: 'Dedução de até 4% do IR devido para empresas tributadas com base no Lucro Real que apoiarem nossos projetos culturais e educativos.'
    },
    {
      icon: <Trophy size={32} className="text-green-700" />,
      title: 'Lei de Incentivo ao Esporte',
      description: 'Até 2% de dedução no Imposto de Renda para patrocínio de atividades de integração e esporte comunitário.'
    },
    {
      icon: <HeartHandshake size={32} className="text-green-700" />,
      title: 'Fundo da Infância e Adolescência',
      description: 'Possibilidade de destinar até 1% do IR devido diretamente para ações que beneficiam os jovens de nossas comunidades.'
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-green-900 text-white relative overflow-hidden" id="empresas">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            className="max-w-xl"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Sua Empresa Pode Fazer a Diferença</h2>
            <p className="text-green-100 text-lg mb-8 leading-relaxed">
              Junte-se a nós como patrocinador e utilize os benefícios fiscais para transformar impostos em impacto socioambiental real. Reforce suas práticas ESG com projetos sérios e auditáveis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-green-900 font-bold rounded-xl hover:bg-gray-50 transition-colors shadow-lg"
              >
                <Briefcase size={20} />
                Seja um Patrocinador
              </a>
              <a 
                href="/transparencia" 
                className="inline-flex items-center justify-center px-8 py-4 bg-green-800 text-white font-bold rounded-xl hover:bg-green-700 transition-colors border border-green-700"
              >
                Ver Transparência
              </a>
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
            className="flex flex-col gap-6"
          >
            {beneficios.map((beneficio, idx) => (
              <motion.div 
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="bg-green-800/50 backdrop-blur-sm rounded-2xl p-6 border border-green-700 flex gap-6 items-start"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mt-1">
                  {beneficio.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">{beneficio.title}</h3>
                  <p className="text-green-100 leading-relaxed text-sm">
                    {beneficio.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
