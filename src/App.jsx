import Buscador from "./components/Buscador";
import FormularioContacto from "./components/FormularioContacto";
import ListaContactos from "./components/ListaContactos";

function App() {
  return (
    <div className="app-container">
      <div className="tarjeta fondo-arbol">
        <h1 id="titulo">Agenda de Contactos (0 contactos)</h1>

        <Buscador />
        <FormularioContacto />
        <ListaContactos />
      </div>
    </div>
  );
}

export default App;
