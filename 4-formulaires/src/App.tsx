import './App.css'
import Form from './components/Form'
import Form6 from './components/Checkbox'
import Form5 from './components/Inputmulti'
import Form3 from './components/Select'
import Form4 from './components/Selectmulti'
import Form2 from './components/Textarea'
import Form7 from './components/Formactions'

function App() {

  return (
    <>
      <h1>Les formulaires</h1>
      <h2>Exemple de formulaire avec Input</h2>
      <Form />
      <h2>Exemple de formulaire avec Textarea</h2>
      <Form2 />
      <h2>Exemple de formulaire avec Select</h2>
      <Form3 />
      <h2>Exemple de formulaire avec Select multiple</h2>
      <Form4 />
      <h2>Exemple de formulaire avec Input multiple</h2>
      <Form5 />
      <h2>Exemple de formulaire avec Checkbox</h2>
      <Form6 />
      <h2>Exemple de formulaire avec Form Actions</h2>
      <Form7 />
    </>
  )
}

export default App
