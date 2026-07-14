import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import MenuDetail from '@/pages/MenuDetail';
import Dishes from '@/pages/Dishes';
import DishDetail from '@/pages/DishDetail';
import Settings from '@/pages/Settings';
import Share from '@/pages/Share';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu/:id" element={<MenuDetail />} />
        <Route path="/dishes" element={<Dishes />} />
        <Route path="/dishes/:id" element={<DishDetail />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/share/:token" element={<Share />} />
      </Routes>
    </HashRouter>
  );
}
