import { HashRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard/Dashboard';
import Founders from './pages/Founders/Founders';
import FounderWorkspace from './pages/FounderWorkspace/FounderWorkspace';
import Companies from './pages/Companies/Companies';
import Compare from './pages/Compare/Compare';
import Portfolio from './pages/Portfolio/Portfolio';
import Intelligence from './pages/Intelligence/Intelligence';
import Search from './pages/Search/Search';
import InvestmentMemos from './pages/InvestmentMemos/InvestmentMemos';
import ThesisEngine from './pages/ThesisEngine/ThesisEngine';
import VCAnalyst from './pages/VCAnalyst/VCAnalyst';
import Settings from './pages/Settings/Settings';
import Traceability from './pages/Traceability/Traceability';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="founders" element={<Founders />} />
          <Route path="founders/:id" element={<FounderWorkspace />} />
          <Route path="companies" element={<Companies />} />
          <Route path="compare" element={<Compare />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="intelligence" element={<Intelligence />} />
          <Route path="search" element={<Search />} />
          <Route path="memos" element={<InvestmentMemos />} />
          <Route path="thesis" element={<ThesisEngine />} />
          <Route path="analyst" element={<VCAnalyst />} />
          <Route path="traceability" element={<Traceability />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
