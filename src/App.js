import Compteur from './Compteur';
import FocusInput from './FocusInput';
import CompteurRendu from './CompteurRendu';
import ListeArticles from './ListeArticles';
import Timer from './Timer';
import './App.css';
function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>TP Hooks Avancés</h1>

      <h2>useReducer</h2>
      <Compteur />

      <h2>useRef Focus</h2>
      <FocusInput />

      <h2>Nombre de rendus</h2>
      <CompteurRendu />

      <h2>API Fetch</h2>
      <ListeArticles />

      <h2>Timer</h2>
      <Timer />
    </div>
  );
}

export default App;