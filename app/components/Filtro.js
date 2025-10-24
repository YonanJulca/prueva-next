const Filtro = ({ setBusqueda }) => {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Buscar curso..."
        onChange={(e) => setBusqueda(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded"
      />
    </div>
  );
};
