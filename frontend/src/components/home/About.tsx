import { motion } from 'framer-motion';

export function About() {
  const values = [
    {
      title: 'Missão',
      icon: '/assets/mission-icon.svg',
      description: 'Transformar municípios em polos de economia verde através de soluções integradas e sustentáveis.'
    },
    {
      title: 'Visão',
      icon: '/assets/vision-icon.svg',
      description: 'Ser referência nacional em estruturação de projetos municipais de sustentabilidade.'
    },
    {
      title: 'Responsabilidade',
      icon: '/assets/responsibility-icon.svg',
      description: 'Garantir transparência, eficiência e impacto social positivo em todos os projetos.'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4 tracking-tight">Instituto EcoVitta</h2>
          <p className="text-lg text-muted-foreground">
            Liderando a transformação de municípios em polos de economia verde
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              O Instituto EcoVitta, em parceria estratégica com o Instituto Brasileiro de 
              Educação e Desenvolvimento em Inovação Sustentável (IBEDIS), criou o{' '}
              <strong className="text-primary font-semibold">Programa de Estruturação Verde Municipal (PEVEM)</strong>, 
              uma iniciativa revolucionária que transforma a sustentabilidade de custo em fonte de receita para municípios.
            </p>
            <p>
              Através de um acordo de cooperação técnica multilateral, oferecemos soluções 
              integradas que combinam pesquisa científica, tecnologia de ponta e instrumentos 
              financeiros verdes, criando um ecossistema completo para implementação de 
              políticas sustentáveis municipais.
            </p>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
            className="w-full lg:w-1/2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((val, idx) => (
                <motion.div 
                  key={idx} 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className={`p-6 bg-card rounded-2xl border border-border hover:shadow-xl transition-all duration-300 ${idx === 2 ? 'sm:col-span-2' : ''}`}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <img src={val.icon} alt={val.title} className="w-6 h-6" loading="lazy" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-2">{val.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{val.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
