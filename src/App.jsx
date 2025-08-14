import "./index.css";
// import PLANTS from "./data";
import PlantSelection from "./PlantSelection";
import Cart from "./Cart";
import { ShopProvider } from "./ThemeContext";

export default function App() {
  return (
    <>
      <ShopProvider>
        <header>
          <h1>Proper Plants</h1>
        </header>
        <main>
          <PlantSelection />
          <Cart />
        </main>
      </ShopProvider>
    </>
  );
}
