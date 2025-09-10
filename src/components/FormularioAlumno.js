import React, { useState } from 'react';

const FormularioAlumno = ({ onAgregarAlumno, onCancelar }) => {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        edad: '',
        curso: '',
        telefono: '',
        ciudad: ''
    });

    const [errores, setErrores] = useState({});

    const cursos = [
        'Desarrollo Web',
        'React Básico',
        'React Avanzado', 
        'JavaScript',
        'Node.js',
        'Python',
        'Diseño UX/UI',
        'Base de Datos',
        'DevOps'
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Limpiar error del campo cuando se empieza a escribir
        if (errores[name]) {
            setErrores(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validarFormulario = () => {
        const nuevosErrores = {};

        if (!formData.nombre.trim()) {
            nuevosErrores.nombre = 'El nombre es obligatorio';
        }

        if (!formData.email.trim()) {
            nuevosErrores.email = 'El email es obligatorio';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            nuevosErrores.email = 'El email no es válido';
        }

        if (!formData.edad) {
            nuevosErrores.edad = 'La edad es obligatoria';
        } else if (formData.edad < 15 || formData.edad > 80) {
            nuevosErrores.edad = 'La edad debe estar entre 15 y 80 años';
        }

        if (!formData.curso) {
            nuevosErrores.curso = 'Selecciona un curso';
        }

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (validarFormulario()) {
            onAgregarAlumno({
                ...formData,
                edad: parseInt(formData.edad)
            });
            
            // Limpiar formulario
            setFormData({
                nombre: '',
                email: '',
                edad: '',
                curso: '',
                telefono: '',
                ciudad: ''
            });
        }
    };

    return (
        <div className="formulario-container">
            <div className="formulario-header">
                <h2> Agregar Nuevo Alumno</h2>
                <p>Complete la información del estudiante</p>
            </div>

            <form onSubmit={handleSubmit} className="formulario-alumno">
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="nombre">👤 Nombre Completo *</label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Ej: Juan Pérez García"
                            className={errores.nombre ? 'error' : ''}
                        />
                        {errores.nombre && <span className="error-text">{errores.nombre}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="email"> Email *</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Ej: juan@ejemplo.com"
                            className={errores.email ? 'error' : ''}
                        />
                        {errores.email && <span className="error-text">{errores.email}</span>}
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="edad"> Edad *</label>
                        <input
                            type="number"
                            id="edad"
                            name="edad"
                            value={formData.edad}
                            onChange={handleChange}
                            placeholder="Ej: 25"
                            min="15"
                            max="80"
                            className={errores.edad ? 'error' : ''}
                        />
                        {errores.edad && <span className="error-text">{errores.edad}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="curso"> Curso *</label>
                        <select
                            id="curso"
                            name="curso"
                            value={formData.curso}
                            onChange={handleChange}
                            className={errores.curso ? 'error' : ''}
                        >
                            <option value="">Seleccionar curso...</option>
                            {cursos.map(curso => (
                                <option key={curso} value={curso}>{curso}</option>
                            ))}
                        </select>
                        {errores.curso && <span className="error-text">{errores.curso}</span>}
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="telefono"> Teléfono</label>
                        <input
                            type="tel"
                            id="telefono"
                            name="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            placeholder="Ej: +57 300 123 4567"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="ciudad">Ciudad</label>
                        <input
                            type="text"
                            id="ciudad"
                            name="ciudad"
                            value={formData.ciudad}
                            onChange={handleChange}
                            placeholder="Ej: Bogotá, Colombia"
                        />
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" onClick={onCancelar} className="btn-cancel">
                         Cancelar
                    </button>
                    <button type="submit" className="btn-submit">
                         Agregar Alumno
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FormularioAlumno;