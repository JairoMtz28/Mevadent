import './Agenda.css'
import Menu from './Menu.js'

function Agenda() {
  return (
    <div className="agenda-container">
      <Menu />
      <div className="agenda-content">
        
        <table className="tabla">
        <thead>
          <tr>
            <th></th>
            <th>Lunes</th>
            <th>Martes</th>
            <th>Miercoles</th>
            <th>Jueves</th>
            <th>Viernes</th>
            <th>Sabado</th>
            <th>Domingo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2025-10-26</td>
            <td>Reunión</td>
            <td>10:00 AM</td>
          </tr>
          <tr>
            <td>2025-10-27</td>
            <td>Entrega de proyecto</td>
            <td>3:00 PM</td>
          </tr>
        </tbody>
      </table>

      </div>
    </div>
  );
}

export default Agenda;
