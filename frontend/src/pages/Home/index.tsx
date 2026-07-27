import { Hero } from '../../components/home/Hero';
import { Stats } from '../../components/home/Stats';
import { About } from '../../components/home/About';
import { Team } from '../../components/home/Team';
import { Projects } from '../../components/home/Projects';
import { AtuacaoSocial } from '../../components/home/AtuacaoSocial';
import { Partnership } from '../../components/home/Partnership';
import { Empresas } from '../../components/home/Empresas';
import { Registration } from '../../components/home/Registration';
import { Newsletter } from '../../components/home/Newsletter';
import { useSeoMeta } from '../../hooks/useSeoMeta';
import { getLocalBusinessSchema } from '../../services/seo/schema';

export function Home() {
  useSeoMeta({
    title: 'Instituto Ecovitta - Inovação e Sustentabilidade',
    description: 'Transformando cidades em polos de economia verde através de soluções integradas e instrumentos financeiros inovadores.',
    ogImage: '/assets/logoecovita.png'
  });

  const schema = getLocalBusinessSchema();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Hero />
      <Stats />
      <About />
      <Team />
      <Projects />
      <AtuacaoSocial />
      <Partnership />
      <Empresas />
      <Registration />
      <Newsletter />
    </>
  );
}
