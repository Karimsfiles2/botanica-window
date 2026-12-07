import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import PageHome from './pages/PageHome';
import PageGarden from './pages/PageGarden';
import PagePlants from './pages/PagePlants';
import PageTips from './pages/PageTips';
import PageGallery from './pages/PageGallery';
import PageShop from './pages/PageShop';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<PageHome />} />
        <Route path="/garden" element={<PageGarden />} />
        <Route path="/plants" element={<PagePlants />} />
        <Route path="/tips" element={<PageTips />} />
        <Route path="/gallery" element={<PageGallery />} />
        <Route path="/shop" element={<PageShop />} />
      </Routes>
    </Layout>
  );
}

export default App;