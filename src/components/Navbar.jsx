import './Navbar.css';

function Navbar({ onReintentar, loading }) {
  return (
    <header className="cabecera">
      <div className="cabecera-izquierda">
        <div className="logo-icono">&#127859;</div>
        <div className="cabecera-texto">
          <h1 className="cabecera-titulo">Cocina Chilena</h1>
          <span className="cabecera-sub">Panel de Administración</span>
        </div>
      </div>
      <div className="cabecera-derecha">
        <button
          className="btn-sincronizar"
          onClick={onReintentar}
          disabled={loading}
        >
          <span className="btn-icono">{loading ? '&#8987;' : '&#8635;'}</span>
          {loading ? 'Sincronizando...' : 'Sincronizar Datos'}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
