import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import './App.css';
import './responsive.css';

// Lazy load page components
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const Services = lazy(() => import('./pages/Services'));
const MarketPlace = lazy(() => import('./pages/MarketPlace'));
const CloudBackup = lazy(() => import('./pages/services/CloudBackup'));
const Office365Migration = lazy(() => import('./pages/services/Office365Migration'));
const EmailConversion = lazy(() => import('./pages/services/EmailConversion'));
const TenantToTenantMigration = lazy(() => import('./pages/services/TenantToTenantMigration'));
const GoogleWorkspaceToMicrosoft365Migration = lazy(() => import('./pages/services/GoogleWorkspaceToMicrosoft365Migration'));
const DataMigration = lazy(() => import('./pages/services/DataMigration'));

// Loading fallback component
const LoadingFallback = () => (
  <div className="loading-container" style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh',
    fontSize: '1.2rem',
    color: '#646cff'
  }}>
    <div className="loading-spinner">Loading Shefware...</div>
  </div>
);

function App() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="products" element={<Products />} />
          <Route path="market-place" element={<MarketPlace />} />
          <Route path="why-shefware" element={<Home />} />
          <Route path="services/cloud-backup" element={<CloudBackup />} />
          <Route path="services/office-365-migration" element={<Office365Migration />} />
          <Route path="services/email-conversion" element={<EmailConversion />} />
          <Route path="services/tenant-to-tenant-migration" element={<TenantToTenantMigration />} />
          <Route path="services/google-workspace-to-microsoft-365-migration" element={<GoogleWorkspaceToMicrosoft365Migration />} />
          <Route path="services/data-migration" element={<DataMigration />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;


