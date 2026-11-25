import { useState, useEffect } from 'react';
import api from '../../services/api';
import Swal from 'sweetalert2';

export default function ListaProductoras() {
  const [productoras, setProductoras] = useState([]);
  const [form, setForm] = useState({ nombre: '', estado: 'Activo', slogan: '', descripcion: '' });
  const [idEditando, setIdEditando] = useState(null);

  const cargarProductoras = async () => {
    try {
      const respuesta = await api.get('/productoras');
      setProductoras(respuesta.data);
    } catch (error) {
      console.error("Error al cargar:", error);
    }
  };

  useEffect(() => {
    cargarProductoras();
  }, []);

  const guardarProductora = async (e) => {
    e.preventDefault();
    try {
      if (idEditando) {
        await api.put(`/productoras/${idEditando}`, form);
        Swal.fire('¡Actualizado!', 'La productora ha sido actualizada.', 'success');
      } else {
        await api.post('/productoras', form);
        Swal.fire('¡Guardado!', 'La productora ha sido creada.', 'success');
      }
      setForm({ nombre: '', estado: 'Activo', slogan: '', descripcion: '' });
      setIdEditando(null);
      cargarProductoras();
    } catch (error) {
      console.error("Error al guardar:", error);
      Swal.fire('Error', 'No se pudo guardar la productora.', 'error');
    }
  };

  const editarProductora = (productora) => {
    setForm({ 
      nombre: productora.nombre, 
      estado: productora.estado, 
      slogan: productora.slogan || '', 
      descripcion: productora.descripcion || '' 
    });
    setIdEditando(productora.id);
  };

  const eliminarProductora = async (id) => {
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
        await api.delete(`/productoras/${id}`);
        Swal.fire('¡Eliminado!', 'La productora ha sido borrada.', 'success');
        cargarProductoras();
      } catch (error) {
        console.error("Error al eliminar:", error);
        Swal.fire('Error', 'No se pudo eliminar.', 'error');
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Módulo de Productoras</h2>
      
      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={guardarProductora} className="row g-3">
            <div className="col-md-6">
              <label>Nombre de la Productora</label>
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
            <div className="col-md-3">
              <label>Slogan</label>
              <input type="text" className="form-control" 
                value={form.slogan}
                onChange={(e) => setForm({...form, slogan: e.target.value})} />
            </div>
            <div className="col-12">
              <label>Descripción</label>
              <input type="text" className="form-control" 
                value={form.descripcion}
                onChange={(e) => setForm({...form, descripcion: e.target.value})} />
            </div>
            <div className="col-12">
              <button type="submit" className={`btn ${idEditando ? 'btn-warning' : 'btn-primary'}`}>
                {idEditando ? 'Actualizar Productora' : 'Guardar Productora'}
              </button>
              {idEditando && (
                <button type="button" className="btn btn-secondary ms-2" onClick={() => { setIdEditando(null); setForm({ nombre: '', estado: 'Activo', slogan: '', descripcion: '' }); }}>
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
            <th>Slogan</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productoras.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>
                <span className={`badge ${p.estado === 'Activo' ? 'bg-success' : 'bg-danger'}`}>
                  {p.estado}
                </span>
              </td>
              <td>{p.slogan}</td>
              <td>{p.descripcion}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => editarProductora(p)}>
                  Editar
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => eliminarProductora(p.id)}>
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