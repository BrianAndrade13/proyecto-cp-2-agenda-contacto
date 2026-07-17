import { guardarContacto } from "../contactos";

function FormularioContacto() {
  return (
    <div id="formulario">
      <input type="text" id="nombreContacto" placeholder="Nombre" />
      <input type="text" id="correoContacto" placeholder="Correo" />
      <input type="text" id="telefonoContacto" placeholder="Teléfono" />
      <button id="btnGuardar" type="button" onClick={guardarContacto}>
        Guardar
      </button>
    </div>
  );
}

export default FormularioContacto;
