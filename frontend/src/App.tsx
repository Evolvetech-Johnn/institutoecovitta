import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

import { Home } from './pages/Home';
import { Politica } from './pages/Politica';
import { Termos } from './pages/Termos';
import { Transparencia } from './pages/Transparencia';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="politica-privacidade" element={<Politica />} />
          <Route path="termos-uso" element={<Termos />} />
          <Route path="transparencia" element={<Transparencia />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
