import { useState } from "react";
import "./Form.css";
import { STORAGE_KEY } from "../../const/constants";
import { useNavigate } from "react-router-dom";

export const Form = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const getStoredProducts = () => {
    let datalist = localStorage.getItem(STORAGE_KEY);
    datalist = JSON.parse(datalist) || [];
    return datalist;
  };

  const isValidForm = () => {
    const nombreOk = formData.nombre.trim() !== "";
    const descripcionOk = formData.descripcion.trim() !== "";
    const precioStr = formData.precio.trim();
    const precioOk = precioStr !== "" && !Number.isNaN(Number(precioStr));
    return nombreOk && descripcionOk && precioOk;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValidForm()) return;

    const newProduct = {
      nombre: formData.nombre.trim(),
      descripcion: formData.descripcion.trim(),
      precio: Number(formData.precio),
    };

    const updatedList = [...getStoredProducts(), newProduct];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));

    setFormData({
      nombre: "",
      descripcion: "",
      precio: "",
    });
  };

  const handleViewTable = () => {
    navigate("/table");
  };

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <h2 className="form-title">Agregar Nuevo Producto</h2>

        <form onSubmit={handleSubmit} className="form-content">
          <div className="form-group">
            <label htmlFor="nombre">Nombre:</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ingrese el nombre del producto"
            />
          </div>

          <div className="form-group">
            <label htmlFor="descripcion">Descripción:</label>
            <textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              placeholder="Describa las características del producto"
              rows={3}
            />
          </div>

          <div className="form-group">
            <label htmlFor="precio">Precio:</label>
            <input
              id="precio"
              name="precio"
              type="number"
              min="0"
              step="0.01"
              value={formData.precio}
              onChange={handleChange}
              placeholder="Ingrese el precio en soles"
            />
          </div>

          <div className="form-buttons">
            <button type="submit" disabled={!isValidForm()}>
              Agregar Producto
            </button>

            <button type="button" onClick={handleViewTable}>
              Visualizar tabla
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
