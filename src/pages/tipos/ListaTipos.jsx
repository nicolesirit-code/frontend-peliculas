import { useState, useEffect } from 'react';
import api from '../../services/api';
import Swal from 'sweetalert2';

export default function ListaTipos() {
  const [tipos, setTipos] = useState([]);
  const [form, setForm] = useState({ nombre: '', descripcion: '' });
  const [idEditando, setIdEditando] = useState(null);

  const cargarTipos = async () => {
    try {
      const respuesta = await api.get('/tipos');
      setTipos(respuesta.data);
    } catch (error) {
      console.error("Error al cargar:", error);
    }
  };

  useEffect(() => {
    cargarTipos();
  }, []);

  const guardarTipo = async (e) => {
    e.preventDefault();
    try {
      if (idEditando) {
        await api.put(`/tipos/${idEditando}`, form);
        Swal.fire('¡Actualizado!', 'El tipo ha sido actualizado.', 'success');
      } else {
        await api.post('/tipos', form);
        Swal.fire('¡Guardado!', 'El tipo ha sido creado.', 'success');
      }
      setForm({ nombre: '', descripcion: '' });
      setIdEditando(null);
      cargarTipos();
    } catch (error) {
      console.error("Error al guardar:", error);
      Swal.fire('Error', 'No se pudo guardar el tipo.', 'error');
    }
  };

  const editarTipo = (tipo) => {
    setForm({ nombre: tipo.nombre, descripcion: tipo.descripcion });
    setIdEditando(tipo.id);
  };

  const eliminarTipo = async (id) => {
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
        await api.delete(`/tipos/${id}`);
        Swal.fire('¡Eliminado!', 'El tipo ha sido borrado.', 'success');
        cargarTipos();
      } catch (error) {
        console.error("Error al eliminar:", error);
        Swal.fire('Error', 'No se pudo eliminar.', 'error');
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Módulo de Tipos</h2>
      
      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={guardarTipo} className="row g-3">
            <div className="col-md-4">
              <label>Nombre</label>
              <input type="text" className="form-control" required
                value={form.nombre}
                onChange={(e) => setForm({...form, nombre: e.target.value})} />
            </div>
            <div className="col-md-8">
              <label>Descripción</label>
              <input type="text" className="form-control" 
                value={form.descripcion}
                onChange={(e) => setForm({...form, descripcion: e.target.value})} />
            </div>
            <div className="col-12">
              <button type="submit" className={`btn ${idEditando ? 'btn-warning' : 'btn-primary'}`}>
                {idEditando ? 'Actualizar Tipo' : 'Guardar Tipo'}
              </button>
              {idEditando && (
                <button type="button" className="btn btn-secondary ms-2" onClick={() => { setIdEditando(null); setForm({ nombre: '', descripcion: '' }); }}>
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
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {tipos.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.nombre}</td>
              <td>{t.descripcion}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => editarTipo(t)}>
                  Editar
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => eliminarTipo(t.id)}>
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