import Saludo from "./components/Saludo";
import MatematicasMagicas from "./components/MatematicasMagicas";
import TarjetaUsuario from "./components/TarjetaUsuario";
import BotonLIke from "./components/BotonLike";
import PostConEfecto from "./components/PostConEfecto";

function App() {
return (
  <div>
    <Saludo/>
    <MatematicasMagicas/>
    <h1>Lista de Jugadores</h1>
    <TarjetaUsuario nombre="Lucía" juegoFavorito="Valorant" />
    <TarjetaUsuario nombre="Marcos" juegoFavorito="Minecraft" />
    <TarjetaUsuario nombre="Sofía" juegoFavorito="Elden Ring" />
     <PostConEfecto/>
    <BotonLIke/>
  </div>
);
}

export default App