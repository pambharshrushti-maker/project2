import { useStore } from "./StoreContext";

export default function StoreModels() {
  const {
    modal,
    selectedProduct,
    closeModal,
    addToCart
  } = useStore();

  if (!modal || !selectedProduct) return null;

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div
        className="product-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={closeModal}
        >
          ×
        </button>

        <img
          src={selectedProduct.image}
          alt={selectedProduct.name}
        />

        <div>
          <h2>{selectedProduct.name}</h2>

          <h3>
            ${selectedProduct.price.toLocaleString("en-US")}
          </h3>

          <p>Discover quality products at amazing prices.</p>

          <button
            className="primary-btn"
            onClick={() => {
              addToCart(selectedProduct);
              closeModal();
            }}>
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}