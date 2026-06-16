function TarjetaPelicula({ entradas }) {
  const pelicula = "Toy Story 5";
  const precioEntrada = 8500;

  const total = precioEntrada * (Number(entradas) || 0);

  return (
    <div className="tarjeta">
      <h2>{pelicula}</h2>

      <img
        src="/src/assets/Toy_Story_5.jpg"
        alt="Película Toy Story 5"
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