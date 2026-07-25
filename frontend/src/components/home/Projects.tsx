import { BarChart3, CheckCircle2, MonitorSmartphone, Coins } from 'lucide-react';
import { motion } from 'framer-motion';

export function Projects() {
  const projects = [
    {
      icon: <BarChart3 size={32} className="text-green-600" />,
      title: 'Inventário de Ativos Ambientais',
      description: 'Mapeamento científico do patrimônio natural municipal, incluindo áreas de preservação e potencial para serviços ecossistêmicos.'
    },
    {
      icon: <CheckCircle2 size={32} className="text-green-600" />,
      title: 'Certificação de Sustentabilidade',
      description: 'Protocolos técnicos para validação de projetos ambientais municipais com padrões internacionais.'
    },
    {
      icon: <MonitorSmartphone size={32} className="text-green-600" />,
      title: 'Plataformas Digitais',
      description: 'Sistemas de monitoramento em tempo real e gestão integrada de informações ambientais com tecnologia blockchain.'
    },
    {
      icon: <Coins size={32} className="text-green-600" />,
      title: 'Instrumentos Financeiros Verdes',
      description: 'Estruturação de fundos patrimoniais, debêntures verdes e mecanismos de pagamento por serviços ambientais (PSA).'
    }
  ];

  return (
    <section id="projects" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Programa PEVEM</h2>
          <p className="text-lg text-gray-500">
            Soluções integradas para transformar desafios ambientais em oportunidades econômicas
          </p>
        </div>
        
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div 
              key={idx} 
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
              }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl transition-shadow duration-300 border border-gray-100 flex flex-col items-center text-center cursor-default"
            >
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6">
                {project.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{project.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
