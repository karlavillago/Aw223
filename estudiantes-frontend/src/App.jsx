import Estudiante from "./components/Estudiante";
import "./App.css";
import { useState, useEffect } from "react";
import { obtenerEstudiantes, agregarEstudiante, eliminarEstudiante } from "./services/estudianteService";

export default function App() {
  // manejador de carga de estudiantes
  const [estudiantes, setEstudiantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [carrera, setCarrera] = useState("");

  const cargaEstudiantes = async () => {
    try {
      const data = await obtenerEstudiantes();
      setEstudiantes(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    cargaEstudiantes();
  }, []);

  // manejador de envio del formulario
  const handlerAgregar = async (e) => {
    e.preventDefault();

    if (nombre.trim() === "" || !carrera.trim()) {
      alert("completa nombre y carrera");
      return;
    }
    try {
      await agregarEstudiante(nombre, carrera);
      setNombre("");
      setCarrera("");
      cargaEstudiantes();
    } catch (error) {
      console.log(error);
    }
  };

  // manejador de eliminacion de estudiante
  const handlerEliminar = async (estudiante) => {
    const confirmacion = window.confirm(`¿Estás seguro que borras: ${estudiante.nombre}`);
    if (!confirmacion) return;

    try {
      await eliminarEstudiante(estudiante.id);
      cargaEstudiantes();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="contenedor">
      <h1>Listado de estudiantes</h1>
      <form onSubmit={handlerAgregar}>
        <input
          type="text"
          placeholder="Escribe el nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="text"
          placeholder="Escribe la carrera"
          value={carrera}
          onChange={(e) => setCarrera(e.target.value)}
        />
        <button type="submit">Agregar estudiantes</button>
      </form>
      <h2>Estudiantes Registrados</h2>
      <ul>
        {estudiantes.map((estudiante) => (
          <Estudiante
            key={estudiante.id}
            estudiante={estudiante}
            onEliminar={handlerEliminar}
          />
        ))}
      </ul>
      <p>Total de estudiantes: {estudiantes.length}</p>
    </main>
  );
}