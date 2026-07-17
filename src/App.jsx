import Buscador from "./components/Buscador";
import FormularioContacto from "./components/FormularioContacto";
import ListaContactos from "./components/ListaContactos";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        padding: "40px 20px",
        boxSizing: "border-box",
      }}
    >
      <div
      className="fondo-arbol"
      style={{
        width: "100%",
        maxWidth: "600px",
        background: "rgba(255, 255, 255, 0.92)",
        borderRadius: "10px",
        padding: "24px",
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.25)",
      }}
    >
        <h1 id="titulo" style={{ textAlign: "center", marginTop: 0 }}>
          Agenda de Contactos (0 contactos)
        </h1>

        <Buscador />
        <FormularioContacto />
        <ListaContactos />
      </div>
    </div>
  );
}

export default App;
