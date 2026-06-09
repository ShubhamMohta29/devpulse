import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPath, onNavigate }) => {
  return (
    <div className="app-wrapper">
      <Sidebar currentPath={currentPath} onNavigate={onNavigate} />
      <div className="main-content">
        <Header />
        <main className="scrollable-area">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
