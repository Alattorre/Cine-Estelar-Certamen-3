function TarjetaPelicula({ entradas }) {
  const pelicula = "Coco";
  const precioEntrada = 7000;

  const total = precioEntrada * (Number(entradas) || 0);

  return (
    <div className="tarjeta">
      <h2>{pelicula}</h2>

      <img
        src="/src/assets/coco.jpg"
        alt="Película Coco"
        width="250"
      />

      <p>Precio por entrada: ${precioEntrada}</p>
      <p>Número de entradas: {entradas}</p>
      <p>
        <strong>Total a pagar: ${total}</strong>
      </p>
    </div>
  );
}

export default TarjetaPelicula;