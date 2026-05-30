import { AdminPanel } from './components/AdminPanel/AdminPanel';
import { withAuthorization } from './hoc/withAuthorization';

const AdminPanelWithAuth = withAuthorization(AdminPanel, ['admin']);

import './App.css'

function App() {
  const currentUser = { roles: ['user'] };
  
  return (
    <div>
      <h1>Приложение</h1>
      <AdminPanelWithAuth currentUser={currentUser} />
    </div>
  );
}

export default App
