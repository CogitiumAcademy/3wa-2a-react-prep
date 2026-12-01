import { Link, Outlet } from 'react-router';

const Dashboard = () => (
  <main>
    <h1>Tableau de bord</h1>
    <nav aria-label="Navigation du tableau de bord">
      <Link to="/dashboard">Vue générale</Link>{' | '}
      <Link to="/dashboard/stats">Statistiques</Link>{' | '}
      <Link to="/dashboard/profile">Profil</Link>
    </nav>
    <Outlet />
  </main>
);

export default Dashboard;