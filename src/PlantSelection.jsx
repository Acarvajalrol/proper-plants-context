// import PLANTS from "./data";
// import "./Plants.css";
import PLANTS from "./data";
import { useThemeContext } from "./ThemeContext";

export default function PlantSelection() {
  const { addToCart } = useThemeContext();

  return (
    <section className="plants">
      {PLANTS.map((plant) => (
        <ol key={plant.id}>
          <p className="plantEmoji">{plant.image}</p>
          <p>{plant.name}</p>
          <button
            className="addToCartButton"
            onClick={(e) => {
              e.preventDefault();
              addToCart(plant);
            }}
          >
            Add Plant to Cart
          </button>
        </ol>
      ))}
    </section>
  );
}
