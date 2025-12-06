import { useEffect, useState } from "react";
import "./TableResults.css";
import { STORAGE_KEY } from "../../const/constants";
import { useNavigate } from "react-router-dom";

export const TableResults = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let datalist = localStorage.getItem(STORAGE_KEY);
    datalist = JSON.parse(datalist) || [];
    setProducts(datalist);
  }, []);

  const handleBack = () => {
    navigate("/form");
  };

  return (
    <div className="table-wrapper">
      <div className="table-header">
        <h2 className="table-title">Lista de Productos</h2>
        <button type="button" className="btn-back" onClick={handleBack}>
          Atrás
        </button>
      </div>

      {products.length === 0 ? (
        <p className="empty-message">No hay productos agregados todavía.</p>
      ) : (
        <div className="product-grid">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              nombre={product.nombre}
              descripcion={product.descripcion}
              precio={product.precio}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ProductCard = ({ nombre, descripcion, precio }) => {
  const priceNumber = Number(precio);

  return (
    <div className="product-card">
      <h3 className="product-name">{nombre}</h3>
      <p className="product-description">{descripcion}</p>
      <p className="product-price">
        Precio: S/.{" "}
        {Number.isNaN(priceNumber) ? precio : priceNumber.toFixed(2)}
      </p>
    </div>
  );
};
