//import './App.css'
import { useState } from 'react'

function App() {
  const [message, setMessage] = useState('abcd')
  
  const username = 'Phil' 
  
  const quantite = 0
  //const quantite = null
  //const quantite = undefined ;
  //let quantite

  const isLoggedIn = true

  return (
    <>
      <div>
        <h1>Conditions en React</h1>

        <h2>1 : Le && logique :</h2>
        {/* Affiche le message uniquement s'il n'est pas vide */}
        {message && <p>{message}</p>}

        <h2>2 : L'opérateur || (valeur par défaut)' :</h2>
        <p>Bonjour {username || 'invité'}</p>

        <h2>3 : L'opérateur ?? (Nullish coalescing)</h2>
        <p>Quantité : {quantite ?? 10}</p>

        <h2>4 : L'opérateur ternaire</h2>
        <div>
          L’utilisateur <b>{isLoggedIn ? 'est actuellement' : 'n’est pas'}</b> connecté.
        </div>
        <div>
          {isLoggedIn ? <button value="Se déconnecter" /> : <button value="Se connecter" />}
        </div>

      </div>
    </>
  )
}

export default App

