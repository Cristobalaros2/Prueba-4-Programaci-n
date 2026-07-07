import { useState } from 'react';
import './PlatoCard.css';

function PlatoCard({ plato, onActualizar, onEliminar }) {
  const [editando, setEditando] = useState(false);
  const [nuevoPrecio, setNuevoPrecio] = useState('');

  const handleGuardarPrecio = () => {
    const precioNum = Number(nuevoPrecio);
    if (Number.isNaN(precioNum) || precioNum < 0) {
      alert('Ingrese un precio válido (número positivo)');
      return;
    }
    onActualizar(plato.idMeal, precioNum);
    setEditando(false);
    setNuevoPrecio('');
  };

  const handleToggleDisponible = () => {
    onActualizar(plato.idMeal, plato.precio, !plato.disponible);
  };

  return (
    <div className={`plato-card ${!plato.disponible ? 'no-disponible' : ''}`}>
      <div className="plato-img-container">
        <img src={plato.strMealThumb} alt={plato.strMeal} className="plato-img" />
        {!plato.disponible && <div className="badge-agotado">Sin Stock</div>}
        <div className="badge-id">#{plato.idMeal}</div>
      </div>
      <div className="plato-info">
        <h3 className="plato-nombre">{plato.strMeal}</h3>
        <div className="plato-precio">
          {editando ? (
            <div className="precio-editar">
              <input
                type="number"
                value={nuevoPrecio}
                onChange={(e) => setNuevoPrecio(e.target.value)}
                placeholder="$ Ingresar monto"
                className="input-precio"
                min="0"
                step="0.01"
              />
              <button className="btn-apply" onClick={handleGuardarPrecio}>
                Aplicar
              </button>
              <button
                className="btn-discard"
                onClick={() => {
                  setEditando(false);
                  setNuevoPrecio('');
                }}
              >
                Descartar
              </button>
            </div>
          ) : (
            <span className="precio-valor">
              ${plato.precio.toLocaleString('es-CL')}
            </span>
          )}
        </div>
        <div className="plato-acciones">
          {!editando && (
            <button
              className="btn-editar"
              onClick={() => {
                setEditando(true);
                setNuevoPrecio(plato.precio.toString());
              }}
            >
              Ajustar Valor
            </button>
          )}
          <button className="btn-toggle" onClick={handleToggleDisponible}>
            {plato.disponible ? 'Agotar Plato' : 'Reactivar'}
          </button>
          <button className="btn-remove" onClick={() => onEliminar(plato.idMeal)}>
            Quitar del Menú
          </button>
        </div>
      </div>
    </div>
  );
}

export default PlatoCard;
