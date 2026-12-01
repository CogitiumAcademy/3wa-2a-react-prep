import { NavLink } from 'react-router';

const NavBar = () => (
  <nav aria-label="Navigation principale">
    <ul>
      <li>
        <NavLink to="/" end className={({ isActive }) =>
          isActive ? 'active' : ''
        }>Accueil</NavLink>
      </li>
      <li>
        <NavLink to="/post/10" className={({ isActive }) =>
          isActive ? 'active' : ''
        }>Article 10</NavLink>
      </li>
      <li>
        <NavLink to="/post/25" className={({ isActive }) =>
          isActive ? 'active' : ''
        }>Article 25</NavLink>
      </li>
      <li>
        <NavLink to="/bananas" className={({ isActive }) =>
          isActive ? 'active' : ''
        }>Bananas</NavLink>
      </li>
      <li>
        <NavLink to="/logs" className={({ isActive }) =>
          isActive ? 'active' : ''
        }>Logs</NavLink>
      </li>
      <li>
        <NavLink to="/signup" className={({ isActive }) =>
          isActive ? 'active' : ''
        }>Signup</NavLink>
      </li>
    </ul>
  </nav>
);

/* Voir inspecteur :
L'attribut data-discover="true" est un attribut de données HTML (data attribute) injecté automatiquement par React Router (notamment à partir de React Router v7 / framework / routeur client) sur certains liens (<a>) afin d'indiquer que le lien participe à la découverte / préchargement / navigation côté client gérée par le routeur.
*/

export default NavBar;