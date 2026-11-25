import { useState, useEffect } from 'react';
import api from '../../services/api';
import Swal from 'sweetalert2'; // <-- Importamos SweetAlert

export default function ListaGeneros() {
  const [generos, setGeneros] = useState([]);
  const [form, setForm] = useState({ nombre: '', estado: 'Activo', descripcion: '' });
  const [idEditando, setIdEditando] = useState(null); // <-- Guarda el ID si estamos editando

  const cargarGeneros = async () => {
    try {
      const respuesta = await api.get('/generos');
      setGeneros(respuesta.data);
    } catch (error) {
      console.error("Error al cargar:", error);
    }
  };

  useEffect(() => {
    cargarGeneros();
  }, []);

  const guardarGenero = async (e) => {
    e.preventDefault();
    try {
      if (idEditando) {
        // Si hay un ID, actualizamos
        await api.put(`/generos/${idEditando}`, form);
        Swal.fire('¡Actualizado!', 'El género ha sido actualizado.', 'success');
      } else {
        // Si no, creamos uno nuevo
        await api.post('/generos', form);
        Swal.fire('¡Guardado!', 'El género ha sido creado.', 'success');
      }
      setForm({ nombre: '', estado: 'Activo', descripcion: '' });
      setIdEditando(null); // Limpiamos el ID de edición
      cargarGeneros();
    } catch (error) {
      console.error("Error al guardar:", error);
      Swal.fire('Error', 'No se pudo guardar el género.', 'error');
    }
  };

  const editarGenero = (genero) => {
    // Llenamos el formulario con los datos del género seleccionado
    setForm({ nombre: genero.nombre, estado: genero.estado, descripcion: genero.descripcion });
    setIdEditando(genero.id);
  };

  const eliminarGenero = async (id) => {
    // Ventana de confirmación
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: "¡No podrás revertir esto!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/generos/${id}`);
        Swal.fire('¡Eliminado!', 'El género ha sido borrado.', 'success');
        cargarGeneros();
      } catch (error) {
        console.error("Error al eliminar:", error);
        Swal.fire('Error', 'No se pudo eliminar.', 'error');
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Módulo de Géneros</h2>
      
      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={guardarGenero} className="row g-3">
            <div className="col-md-4">
              <label>Nombre</label>
              <input type="text" className="form-control" required
                value={form.nombre}
                onChange={(e) => setForm({...form, nombre: e.target.value})} />
            </div>
            <div className="col-md-3">
              <label>Estado</label>
              <select className="form-select" value={form.estado}
                onChange={(e) => setForm({...form, estado: e.target.value})}>
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
              </select>
            </div>
            <div className="col-md-5">
              <label>Descripción</label>
              <input type="text" className="form-control" 
                value={form.descripcion}
                onChange={(e) => setForm({...form, descripcion: e.target.value})} />
            </div>
            <div className="col-12">
              <button type="submit" className={`btn ${idEditando ? 'btn-warning' : 'btn-primary'}`}>
                {idEditando ? 'Actualizar Género' : 'Guardar Género'}
              </button>
              {idEditando && (
                <button type="button" className="btn btn-secondary ms-2" onClick={() => { setIdEditando(null); setForm({ nombre: '', estado: 'Activo', descripcion: '' }); }}>
                  Cancelar Edición
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Estado</th>
            <th>Descripción</th>
            <th>Acciones</th> {/* <-- Nueva columna */}
          </tr>
        </thead>
        <tbody>
          {generos.map((g) => (
            <tr key={g.id}>
              <td>{g.id}</td>
              <td>{g.nombre}</td>
              <td>
                <span className={`badge ${g.estado === 'Activo' ? 'bg-success' : 'bg-danger'}`}>
                  {g.estado}
                </span>
              </td>
              <td>{g.descripcion}</td>
              <td>
                {/* Botones de acción */}
                <button className="btn btn-sm btn-warning me-2" onClick={() => editarGenero(g)}>
                  Editar
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => eliminarGenero(g.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}