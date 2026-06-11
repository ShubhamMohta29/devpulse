import { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import Reports from './pages/Reports';

function App() {
  const [currentPath, setCurrentPath] = useState('/');
  const [chatContext, setChatContext] = useState<string | undefined>(undefined);

  const navigate = (path: string, context?: string) => {
    setChatContext(context);
    setCurrentPath(path);
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <Dashboard onNavigateToChat={(ctx) => navigate('/chat', ctx)} />;
      case '/chat':
        return <Chat initialContext={chatContext} onContextConsumed={() => setChatContext(undefined)} />;
      case '/reports':
        return <Reports />;
      default:
        return <Dashboard onNavigateToChat={(ctx) => navigate('/chat', ctx)} />;
    }
  };

  return (
    <Layout currentPath={currentPath} onNavigate={(path) => navigate(path)}>
      {renderPage()}
    </Layout>
  );
}

export default App;
