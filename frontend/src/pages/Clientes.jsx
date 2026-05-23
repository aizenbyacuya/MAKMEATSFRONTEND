import { useEffect, useState } from "react";
import api from "../api/axios";

function Clientes() {
  const [clientes, setClientes] = useState([]);

useEffect(() => {
  api.get("/clientes")
    .then(res => {
      console.log(res.data);
      setClientes(res.data);
    })
    .catch(err => console.log(err));
}, []);


  return (
    <div style={{ padding: "20px" }}>
      <h1>Clientes 👤</h1>

      {clientes.length === 0 ? (
        <p>No hay clientes</p>
      ) : (
        clientes.map(c => (
          <div key={c.id} style={{ border: "1px solid #ccc", marginBottom: 10, padding: 10 }}>
            <h3>{c.nombre}</h3>
            <p>{c.telefono}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Clientes;