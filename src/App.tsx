import { useState } from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import DashboardTab from './components/DashboardTab';
import ClientsTab from './components/ClientsTab';
import TemplatesTab from './components/TemplatesTab';
import TasksTab from './components/TasksTab';
import AddClientModal from './components/AddClientModal';
import AddTaskModal from './components/AddTaskModal';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showClientModal, setShowClientModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  function refresh() {
    setRefreshKey((k) => k + 1);
  }

  return (
    <Authenticator>
      {({ signOut, user }) => (
        <div className="app-container">
          <header className="app-header">
            <h1>&#x1F465; Self-Direction Broker CRM</h1>
            <div className="header-actions">
              <button className="btn btn-secondary" onClick={() => setShowTaskModal(true)}>+ Add Task</button>
              <button className="btn btn-primary" onClick={() => setShowClientModal(true)}>+ Add Client</button>
              <span className="user-email">{user?.signInDetails?.loginId}</span>
              <button onClick={signOut} className="btn btn-secondary">Sign Out</button>
            </div>
          </header>

          <div className="tabs">
            <div className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>Dashboard</div>
            <div className={`tab ${activeTab === 'clients' ? 'active' : ''}`} onClick={() => setActiveTab('clients')}>Clients</div>
            <div className={`tab ${activeTab === 'templates' ? 'active' : ''}`} onClick={() => setActiveTab('templates')}>Templates</div>
            <div className={`tab ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>Tasks</div>
          </div>

          <main>
            {activeTab === 'dashboard' && <DashboardTab key={refreshKey} />}
            {activeTab === 'clients' && <ClientsTab key={refreshKey} />}
            {activeTab === 'templates' && <TemplatesTab />}
            {activeTab === 'tasks' && <TasksTab key={refreshKey} />}
          </main>

          {showClientModal && (
            <AddClientModal onClose={() => setShowClientModal(false)} onSaved={() => { setShowClientModal(false); refresh(); }} />
          )}
          {showTaskModal && (
            <AddTaskModal onClose={() => setShowTaskModal(false)} onSaved={() => { setShowTaskModal(false); refresh(); }} />
          )}
        </div>
      )}
    </Authenticator>
  );
}

export default App;
