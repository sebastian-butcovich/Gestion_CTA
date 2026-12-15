import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { BasicView } from "./vistas/VistaGeneral";
import { VehiculosElectricos } from "./vistas/transportesElectricos/vehiculos/Vehiculos";
import { VistaInternaVehiculo } from "./vistas/transportesElectricos/vehiculos/vistaInterna/VistarInternaVehiculo";
import { Telemetria } from "./vistas/transportesElectricos/vehiculos/vistaInterna/telemetria/Telemetria";
import { Partes } from "./vistas/transportesElectricos/vehiculos/vistaInterna/partes/Partes";
import Proyectos from './vistas/gerencia/Proyectos';
import Configuracion from "./vistas/transportesElectricos/vehiculos/vistaInterna/configuracion/Configuracion";
import {DescargaCarga} from "./vistas/transportesElectricos/vehiculos/vistaInterna/descargaCarga/DescargaCarga"
import DistanciaCarga from "./vistas/transportesElectricos/vehiculos/vistaInterna/distanciaCarga/DistanciaCarga";
const rutas = createBrowserRouter([
  {
    path: "/",
    element: <BasicView />,
    children: [
      {
        path: "/",
        element: <Proyectos />
      },
      {
        path: "vehiculos",
        element: <VehiculosElectricos />,
      },
      {
        path: "vistaInterna",
        element: <VistaInternaVehiculo />,
      },
      {
        path: "telemetria",
        element: <Telemetria />
      },
      {
        path: "partes",
        element: <Partes />
      },
      {
        path: "configuracion",
        element: <Configuracion />
      },
      {
        path:"ciclos",
        element:<DescargaCarga/>
      },
      {
        path:"distanciaCarga",
        element:<DistanciaCarga/>
      }
    ],
  },
]);
function App() {
  return (
      <RouterProvider router={rutas}></RouterProvider>)
}
export default App;