import { useState, useEffect } from 'react';
import { fetchPlatosChilenos } from './services/api';
import Navbar from './components/Navbar';
import MenuPizarra from './components/MenuPizarra';
import './App.css';

function App() {
  const [menu, setMenu] = useState(() => {
    try {
      const saved = localStorage.getItem('cocina_chilena_menu');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Error cargando persistencia:', error);
      return [];
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    localStorage.setItem('cocina_chilena_menu', JSON.stringify(menu));
  }, [menu]);

  const cargarDatos = async () => {
    setLoading(true);
    setError(null);
    try {
      const datos = await fetchPlatosChilenos();
      setMenu(datos);
    } catch (err) {
      console.error('Error al cargar platos:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (menu.length === 0) {
      cargarDatos();
    }
  }, []);

  const handleActualizar = (idMeal, nuevoPrecio, nuevaDisponibilidad) => {
    setMenu((prev) =>
      prev.map((plato) => {
        if (plato.idMeal !== idMeal) return plato;
        const actualizado = { ...plato };
        if (nuevoPrecio !== undefined) {
          const precioNum = Number(nuevoPrecio);
          if (Number.isNaN(precioNum) || precioNum < 0) {
            alert('Precio inválido');
            return plato;
          }
          actualizado.precio = precioNum;
        }
        if (nuevaDisponibilidad !== undefined) {
          actualizado.disponible = nuevaDisponibilidad;
        }
        return actualizado;
      })
    );
  };

  const handleEliminar = (idMeal) => {
    if (window.confirm('¿Estás seguro de eliminar este plato del menú?')) {
      setMenu((prev) => prev.filter((plato) => plato.idMeal !== idMeal));
    }
  };

  return (
    <div className="app">
      <Navbar onReintentar={cargarDatos} loading={loading} />
      <main className="main-content">
        {loading && (
          <div className="estado-carga">
            <div className="spinner"></div>
            <p className="carga-texto">Obteniendo datos del servidor...</p>
          </div>
        )}
        {error && (
          <div className="estado-error">
            <div className="error-icono">&#9888;</div>
            <p className="error-mensaje">Fallo de conexión: {error}</p>
            <button className="btn-reintentar-error" onClick={cargarDatos}>
              Intentar Nuevamente
            </button>
          </div>
        )}
        {!loading && !error && (
          <MenuPizarra
            platos={menu}
            onActualizar={handleActualizar}
            onEliminar={handleEliminar}
          />
        )}
      </main>
      <footer className="pie-pagina">
        <p>Cocina Chilena &copy; 2026 &mdash; Sistema de Gestión de Menú</p>
      </footer>
    </div>
  );
}

export default App;
