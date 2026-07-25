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

export function Home() {
  return (
    <>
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
