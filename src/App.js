import React, { useState, useEffect } from 'react';
import Alumnos from './api/Alumnos';
import ListaAlumnos from './components/ListaAlumnos';
import FormularioAlumno from './components/FormularioAlumno';
import './App.css';

function App() {
  const alumnoCtrl = new Alumnos();
  
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // Función para agregar un nuevo alumno
  const agregarAlumno = (nuevoAlumno) => {
    const alumnoConId = {
      ...nuevoAlumno,
      id: Date.now() // ID único basado en timestamp
    };
    setAlumnos(prevAlumnos => [...prevAlumnos, alumnoConId]);
    setMostrarFormulario(false);
  };

  // Función para eliminar un alumno
  const eliminarAlumno = (id) => {
    setAlumnos(prevAlumnos => prevAlumnos.filter(alumno => alumno.id !== id));
  };

  // Cargar datos de API (opcional)
  const cargarDatosAPI = async () => {
    setLoading(true);
    try {
      const response = await alumnoCtrl.consultar();
      setAlumnos(response);
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando datos...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1> Sistema de Gestión de Alumnos</h1>
          <p>Administra y visualiza la información de tus estudiantes</p>
        </header>

        {error && (
          <div className="error-message">
            <span> Error: {error}</span>
            <button onClick={() => setError(null)}>✕</button>
          </div>
        )}

        <div className="actions-bar">
          <button 
            className="btn-primary" 
            onClick={() => setMostrarFormulario(!mostrarFormulario)}
          >
            {mostrarFormulario ? ' Ver Lista' : ' Agregar Alumno'}
          </button>
          
          <button 
            className="btn-secondary" 
            onClick={cargarDatosAPI}
            disabled={loading}
          >
             Cargar desde API
          </button>

          <div className="counter">
             Total: {alumnos.length} alumno{alumnos.length !== 1 ? 's' : ''}
          </div>
        </div>

        <main className="main-content">
          {mostrarFormulario ? (
            <FormularioAlumno 
              onAgregarAlumno={agregarAlumno}
              onCancelar={() => setMostrarFormulario(false)}
            />
          ) : (
            <ListaAlumnos 
              alumnos={alumnos} 
              onEliminarAlumno={eliminarAlumno}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;