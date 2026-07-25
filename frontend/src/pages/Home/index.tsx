import { Hero } from '../../components/home/Hero';
import { Stats } from '../../components/home/Stats';
import { About } from '../../components/home/About';
import { Projects } from '../../components/home/Projects';
import { Partnership } from '../../components/home/Partnership';
import { Registration } from '../../components/home/Registration';
import { Newsletter } from '../../components/home/Newsletter';

export function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Projects />
      <Partnership />
      <Registration />
      <Newsletter />
    </>
  );
}
