import React, { useState } from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import { es } from 'date-fns/locale';
import 'react-datepicker/dist/react-datepicker.css';
import './Menu.css';

registerLocale('es', es);

const Menu = () => {
  const [fecha, setFecha] = useState(new Date());

  return (
    <div className="menu">
      <h2 className="menu-title">Agenda</h2>

      <label className="menu-label">Selecciona una fecha:</label>

      <br></br>

      <DatePicker
        selected={fecha}
        onChange={(date) => setFecha(date)}
        inline
        locale="es"
        dateFormat="dd 'de' MMMM 'de' yyyy"
      />
    </div>
  );
};

export default Menu;
