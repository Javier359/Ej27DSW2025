import { useState } from "react";
import "./App.css";

export default function InputControladoConError() {
  const [usuario, setUsuario] = useState("");
  const [errorUsuario, setErrorUsuario] = useState("");

  const [pasword, setPasword] = useState("");
  const [errorPasword, setErrorPasword] = useState("");

  /*validaciones*/
  const validateField = (name, value) => {
    switch (name) {
      case "usuario":
        if (value.trim() === "") {
          setErrorUsuario("El usuario no puede estar vacío.");
          return false;
        } else if (value.length < 7) {
          setErrorUsuario("El usuario debe tener al menos 7 caracteres.");
          return false;
        } else {
          setErrorUsuario("");
          return true;
        }
      case "pasword":
        if (value.trim() === "") {
          setErrorPasword("La contraseña no puede estar vacía.");
          return false;
        } else if (value.length < 7) {
          setErrorPasword("La contraseña debe tener al menos 7 caracteres.");
          return false;
        } else {
          setErrorPasword("");
          return true;
        }
      default:
        return true;
    }
  };

  const handleChangeUsuario = (e) => {
    const value = e.target.value;
    setUsuario(value);

    /*Ejecutar la validación inmediatamente*/
    validateField("usuario", value);
  };

  const handleChangePasword = (e) => {
    const value = e.target.value;
    setPasword(value);

    /*Ejecutar la validación inmediatamente*/
    validateField("pasword", value);
  };

  /*boton enviar */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (usuario === "" && pasword === "") {
      alert("Por favor, complete los campos del formulario.");
      return;
    }
    if (!errorUsuario && !errorPasword && usuario && pasword) {
      // Aquí iría la lógica para enviar el formulario
      alert("Formulario enviado");
    }else{
      alert("Por favor, corrija los errores antes de enviar el formulario.");
    }
    
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="usuario">Usuario:</label>
          <input
            type="text"
            id="usuario"
            value={usuario}
            placeholder="Ingrese su usuario"
            onChange={handleChangeUsuario}
          />
          {errorUsuario && <p style={{ color: "red" }}>{errorUsuario}</p>}
        </div>

        <div>
          <label htmlFor="pasword">Pasword:</label>
          <input
            type="password"
            id="pasword"
            placeholder="Ingrese su contraseña"
            value={pasword}
            onChange={handleChangePasword}
          />
          {errorPasword && <p style={{ color: "red" }}>{errorPasword}</p>}
        </div>

        <button type="submit">Enviar</button>
      </form>
    </>
  );
}
