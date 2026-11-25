import { useState, useEffect } from 'react';
import api from '../../services/api';
import Swal from 'sweetalert2';

export default function ListaMedia() {
  const [medias, setMedias] = useState([]);
  const [generos, setGeneros] = useState([]);
  const [directores, setDirectores] = useState([]);
  const [productoras, setProductoras] = useState([]);
  const [tipos, setTipos] = useState([]);

  const [form, setForm] = useState({
    serial: '', titulo: '', sinopsis: '', url_pelicula: '', 
    portada: '', anio_estreno: '', genero_id: '', 
    director_id: '', productora_id: '', tipo_id: ''
  });
  
  const [idEditando, setIdEditando] = useState(null);

  const cargarDatos = async () => {
    try {
      const [resMedia, resGeneros, resDirectores, resProductoras, resTipos] = await Promise.all([
        api.get('/media'),
        api.get('/generos'),
        api.get('/directores'),
        api.get('/productoras'),
        api.get('/tipos')
      ]);

      setMedias(resMedia.data);
      setGeneros(resGeneros.data.filter(g => g.estado === 'Activo'));
      setDirectores(resDirectores.data.filter(d => d.estado === 'Activo'));
      setProductoras(resProductoras.data.filter(p => p.estado === 'Activo'));
      setTipos(resTipos.data); 
    } catch (error) {
      console.error("Error al cargar datos:", error);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const guardarMedia = async (e) => {
    e.preventDefault();
    try {
      if (idEditando) {
        await api.put(`/media/${idEditando}`, form);
        Swal.fire('¡Actualizado!', 'La película/serie ha sido actualizada.', 'success');
      } else {
        await api.post('/media', form);
        Swal.fire('¡Guardado!', 'La película/serie ha sido creada.', 'success');
      }
      limpiarFormulario();
      cargarDatos();
    } catch (error) {
      console.error("Error al guardar:", error);
      const mensajeError = error.response?.data?.msg || 'No se pudo guardar. Revisa los datos.';
      Swal.fire('Error', mensajeError, 'error');
    }
  };

  const editarMedia = (media) => {
    setForm({
      serial: media.serial, titulo: media.titulo, sinopsis: media.sinopsis,
      url_pelicula: media.url_pelicula, portada: media.portada,
      anio_estreno: media.anio_estreno, genero_id: media.genero_id,
      director_id: media.director_id, productora_id: media.productora_id,
      tipo_id: media.tipo_id
    });
    setIdEditando(media.id);
  };

  const eliminarMedia = async (id) => {
    const result = await Swal.fire({
      title: '¿Estás seguro?', text: "¡No podrás revertir esto!", icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#d33', cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar', cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/media/${id}`);
        Swal.fire('¡Eliminado!', 'La película/serie ha sido borrada.', 'success');
        cargarDatos();
      } catch (error) {
        console.error("Error al eliminar:", error);
        Swal.fire('Error', 'No se pudo eliminar.', 'error');
      }
    }
  };

  const limpiarFormulario = () => {
    setForm({
      serial: '', titulo: '', sinopsis: '', url_pelicula: '', 
      portada: '', anio_estreno: '', genero_id: '', 
      director_id: '', productora_id: '', tipo_id: ''
    });
    setIdEditando(null);
  };

  return (
    <div className="container mt-4">
      <h2>Módulo de Media (Películas y Series)</h2>
      
      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={guardarMedia} className="row g-3">
            <div className="col-md-3">
              <label>Serial (Único)</label>
              <input type="text" className="form-control" required
                value={form.serial} onChange={(e) => setForm({...form, serial: e.target.value})} />
            </div>
            <div className="col-md-5">
              <label>Título</label>
              <input type="text" className="form-control" required
                value={form.titulo} onChange={(e) => setForm({...form, titulo: e.target.value})} />
            </div>
            <div className="col-md-4">
              <label>Año de Estreno</label>
              <input type="number" className="form-control" required
                value={form.anio_estreno} onChange={(e) => setForm({...form, anio_estreno: e.target.value})} />
            </div>

            <div className="col-md-6">
              <label>URL de la Película (Única)</label>
              <input type="url" className="form-control" required
                value={form.url_pelicula} onChange={(e) => setForm({...form, url_pelicula: e.target.value})} />
            </div>
            <div className="col-md-6">
              <label>URL de la Imagen de Portada</label>
              <input type="url" className="form-control" 
                value={form.portada} onChange={(e) => setForm({...form, portada: e.target.value})} />
            </div>

            <div className="col-md-3">
              <label>Género (Solo Activos)</label>
              <select className="form-select" required value={form.genero_id} 
                onChange={(e) => setForm({...form, genero_id: e.target.value})}>
                <option value="">Seleccione...</option>
                {generos.map(g => <option key={g.id} value={g.id}>{g.nombre}</option>)}
              </select>
            </div>
            <div className="col-md-3">
              <label>Director (Solo Activos)</label>
              <select className="form-select" required value={form.director_id} 
                onChange={(e) => setForm({...form, director_id: e.target.value})}>
                <option value="">Seleccione...</option>
                {directores.map(d => <option key={d.id} value={d.id}>{d.nombres}</option>)}
              </select>
            </div>
            <div className="col-md-3">
              <label>Productora (Solo Activos)</label>
              <select className="form-select" required value={form.productora_id} 
                onChange={(e) => setForm({...form, productora_id: e.target.value})}>
                <option value="">Seleccione...</option>
                {productoras.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
              </select>
            </div>
            <div className="col-md-3">
              <label>Tipo</label>
              <select className="form-select" required value={form.tipo_id} 
                onChange={(e) => setForm({...form, tipo_id: e.target.value})}>
                <option value="">Seleccione...</option>
                {tipos.map(t => <option key={t.id} value={t.id}>{t.nombre}</option>)}
              </select>
            </div>

            <div className="col-12">
              <label>Sinopsis</label>
              <textarea className="form-control" rows="2"
                value={form.sinopsis} onChange={(e) => setForm({...form, sinopsis: e.target.value})}></textarea>
            </div>

            <div className="col-12 mt-3">
              <button type="submit" className={`btn ${idEditando ? 'btn-warning' : 'btn-primary'}`}>
                {idEditando ? 'Actualizar Media' : 'Guardar Media'}
              </button>
              {idEditando && (
                <button type="button" className="btn btn-secondary ms-2" onClick={limpiarFormulario}>
                  Cancelar Edición
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Portada</th>
              <th>Título</th>
              <th>Año</th>
              <th>Género</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {medias.map((m) => (
              <tr key={m.id} style={{ verticalAlign: 'middle' }}>
                <td>
                  {m.portada && 
                    <img src={m.portada} alt="portada" style={{ width: '50px', borderRadius: '5px' }} />}
                </td>
                <td>{m.titulo}</td>
                <td>{m.anio_estreno}</td>
                <td>{m.genero}</td> 
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => editarMedia(m)}>Editar</button>
                  <button className="btn btn-sm btn-danger" onClick={() => eliminarMedia(m.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}