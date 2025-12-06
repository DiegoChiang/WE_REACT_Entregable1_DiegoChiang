import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Form } from "./componentes/form/Form";
import { TableResults } from "./componentes/table/TableResults";

export const AppRouter = () => {
  const NotFound = () => (
    <div>
      <h2>404 - Página no encontrada</h2>
      <p>La ruta que estás intentando visitar no existe.</p>
    </div>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/form" element={<Form />} />
        <Route path="/table" element={<TableResults />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};
