import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Authenticator>
      {({ signOut, user }) => (
        <div className="app-container">
          <header className="app-header">
            <h1>OPWDD Broker CRM</h1>
            <div className="header-actions">
              <span className="user-email">{user?.signInDetails?.loginId}</span>
              <button onClick={signOut} className="btn-signout">
                Sign Out
              </button>
            </div>
          </header>
          <main>
            <Dashboard />
          </main>
        </div>
      )}
    </Authenticator>
  );
}

export default App;
