import TextForm from "./components/TextForm";
import TextList from "./components/TextList";
import "./styles/main.scss";

const App = () => {
  return (
    <main style={{ maxWidth: "500px", margin: "2rem auto" }}>
      <h1>Mise en forme de texte</h1>
      <TextForm />
      <hr />
      <TextList />
    </main>
  );
};

export default App;
