import React from 'react';

const ListaAlumnos = ({ alumnos, onEliminarAlumno }) => {
    if (!Array.isArray(alumnos) || alumnos.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">📚</div>
                <h3>No hay alumnos registrados</h3>
                <p>Comienza agregando tu primer estudiante usando el botón "Agregar Alumno"</p>
            </div>
        );
    }

    const obtenerIniciales = (nombre) => {
        return nombre
            .split(' ')
            .map(palabra => palabra[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    };

    const obtenerColorAvatar = (nombre) => {
        const colores = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
            '#FECA57', '#FF9FF3', '#54A0FF', '#5F27CD'
        ];
        const index = nombre.length % colores.length;
        return colores[index];
    };

    return (
        <div className="lista-container">
            <div className="lista-header">
                <h2> Lista de Alumnos</h2>
                <div className="lista-stats">
                    {alumnos.length} estudiante{alumnos.length !== 1 ? 's' : ''} registrado{alumnos.length !== 1 ? 's' : ''}
                </div>
            </div>

            <div className="alumnos-grid">
                {alumnos.map(alumno => (
                    <div key={alumno.id} className="alumno-card">
                        <div className="card-header">
                            <div 
                                className="avatar"
                                style={{ backgroundColor: obtenerColorAvatar(alumno.nombre) }}
                            >
                                {obtenerIniciales(alumno.nombre)}
                            </div>
                            <button 
                                className="btn-eliminar"
                                onClick={() => onEliminarAlumno(alumno.id)}
                                title="Eliminar alumno"
                            >
                                🗑️
                            </button>
                        </div>

                        <div className="card-body">
                            <h3 className="alumno-nombre">{alumno.nombre}</h3>
                            
                            <div className="alumno-info">
                                <div className="info-item">
                                    <span className="icon">📧</span>
                                    <span className="text">{alumno.email}</span>
                                </div>
                                
                                <div className="info-item">
                                    <span className="icon">🎂</span>
                                    <span className="text">{alumno.edad} años</span>
                                </div>
                                
                                <div className="info-item">
                                    <span className="icon">📚</span>
                                    <span className="text">{alumno.curso}</span>
                                </div>

                                {alumno.telefono && (
                                    <div className="info-item">
                                        <span className="icon">📱</span>
                                        <span className="text">{alumno.telefono}</span>
                                    </div>
                                )}

                                {alumno.ciudad && (
                                    <div className="info-item">
                                        <span className="icon">🏙️</span>
                                        <span className="text">{alumno.ciudad}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="card-footer">
                            <small className="alumno-id">ID: {alumno.id}</small>
                            <div className="status-badge">✅ Activo</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ListaAlumnos;