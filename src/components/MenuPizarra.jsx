import PlatoCard from './PlatoCard';
import './MenuPizarra.css';

function MenuPizarra({ platos, onActualizar, onEliminar }) {
  if (platos.length === 0) {
    return (
      <div className="menu-vacio">
        <div className="vacio-icono">&#127859;</div>
        <p className="vacio-texto">El menú se encuentra vacío</p>
        <p className="vacio-sub">Presiona "Recargar Menú" para cargar platos chilenos</p>
      </div>
    );
  }

  return (
    <section className="seccion-menu">
      <div className="menu-header">
        <h2 className="menu-titulo">Platos Disponibles</h2>
        <span className="menu-contador">{platos.length} items</span>
      </div>
      <div className="menu-grid">
        {platos.map((plato) => (
          <PlatoCard
            key={plato.idMeal}
            plato={plato}
            onActualizar={onActualizar}
            onEliminar={onEliminar}
          />
        ))}
      </div>
    </section>
  );
}

export default MenuPizarra;
