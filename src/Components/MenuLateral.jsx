function MenuLateral({ mudarPagina}) {
  return (
    <aside className="menu-lateral">
      <h2>Menu</h2>

      <button onClick={() => mudarPagina('Dashboard')}>Dashboard</button>
      <button onClick={() => mudarPagina('Áreas de Contribuições')}>Áreas de Contribuições</button>
      <button onClick={() => mudarPagina('Contribuintes')}>Contribuintes</button>
      <button onClick={() => mudarPagina('Login')}>Sair</button>
    </aside>
  )
}

export default MenuLateral