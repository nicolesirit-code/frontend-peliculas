import { useState, useEffect } from 'react';
import api from '../../services/api';
import Swal from 'sweetalert2';

export default function ListaDirectores() {
  const [directores, setDirectores] = useState([]);
  const [form, setForm] = useState({ nombres: '', estado: 'Activo' });
  const [idEditando, setIdEditando] = useState(null);

  const cargarDirectores = async () => {
    try {
      const respuesta = await api.get('/directores');
      setDirectores(respuesta.data);
    } catch (error) {
      console.error("Error al cargar:", error);
    }
  };

  useEffect(() => {
    cargarDirectores();
  }, []);

  const guardarDirector = async (e) => {
    e.preventDefault();
    try {
      if (idEditando) {
        await api.put(`/directores/${idEditando}`, form);
        Swal.fire('¡Actualizado!', 'El director ha sido actualizado.', 'success');
      } else {
        await api.post('/directores', form);
        Swal.fire('¡Guardado!', 'El director ha sido creado.', 'success');
      }
      setForm({ nombres: '', estado: 'Activo' });
      setIdEditando(null);
      cargarDirectores();
    } catch (error) {
      console.error("Error al guardar:", error);
      Swal.fire('Error', 'No se pudo guardar el director.', 'error');
    }
  };

  const editarDirector = (director) => {
    setForm({ nombres: director.nombres, estado: director.estado });
    setIdEditando(director.id);
  };

  const eliminarDirector = async (id) => {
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
        await api.delete(`/directores/${id}`);
        Swal.fire('¡Eliminado!', 'El director ha sido borrado.', 'success');
        cargarDirectores();
      } catch (error) {
        console.error("Error al eliminar:", error);
        Swal.fire('Error', 'No se pudo eliminar.', 'error');
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Módulo de Directores</h2>
      
      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={guardarDirector} className="row g-3">
            <div className="col-md-8">
              <label>Nombres</label>
              <input type="text" className="form-control" required
                value={form.nombres}
                onChange={(e) => setForm({...form, nombres: e.target.value})} />
            </div>
            <div className="col-md-4">
              <label>Estado</label>
              <select className="form-select" value={form.estado}
                onChange={(e) => setForm({...form, estado: e.target.value})}>
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
              </select>
            </div>
            <div className="col-12">
              <button type="submit" className={`btn ${idEditando ? 'btn-warning' : 'btn-primary'}`}>
                {idEditando ? 'Actualizar Director' : 'Guardar Director'}
              </button>
              {idEditando && (
                <button type="button" className="btn btn-secondary ms-2" onClick={() => { setIdEditando(null); setForm({ nombres: '', estado: 'Activo' }); }}>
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
            <th>Nombres</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {directores.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.nombres}</td>
              <td>
                <span className={`badge ${d.estado === 'Activo' ? 'bg-success' : 'bg-danger'}`}>
                  {d.estado}
                </span>
              </td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => editarDirector(d)}>
                  Editar
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => eliminarDirector(d.id)}>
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