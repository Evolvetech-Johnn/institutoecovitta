import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

import { Home } from './pages/Home';
import { Politica } from './pages/Politica';
import { Termos } from './pages/Termos';
import { StrategicPlan } from './pages/StrategicPlan';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="politica-privacidade" element={<Politica />} />
          <Route path="termos-uso" element={<Termos />} />
          <Route path="planejamento-estrategico-secreto" element={<StrategicPlan />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
