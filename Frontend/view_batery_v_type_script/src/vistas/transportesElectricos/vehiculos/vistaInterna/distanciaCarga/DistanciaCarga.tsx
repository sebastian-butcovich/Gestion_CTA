import { useEffect,useState } from 'react';
import styles from './distanciaCarga.module.css'
import {api} from './../../../../../util/peticiones/axiosCliente'
import BarChartComponente from '@/component/graficos/barras/BarrasChart';
type DistanciaCarga = { 
    id:number;
    fecha:string;
    distancia:number;
    carga:number
}
function DistanciaCarga(){
    const [obteniendoDatos,setObteniendoDatos] = useState<boolean>(false);
    const [error, setError] = useState<string|null>(null)
    const [datos, setDatos] = useState<DistanciaCarga[]>([]);
    const obtenerDatos = async ()=>{
        try{
            setObteniendoDatos(true);
            const respuesta = await api.post<DistanciaCarga[]>("/distanciaCarga");
            if(respuesta.status !=200){
                setError(`El servidor delvio una respuesta insactifactoria con estado: ${respuesta.status}`);
            }
        }catch(error:any){
            throw new Error("No se pudieron obtener los datos");
        }finally{
            setObteniendoDatos(false);
        }
    }
    const resultado  =useEffect(()=>{
        obtenerDatos();
    },[])
    return (
        <div >
            <h1>Distancia vs Carga</h1>
            {datos.length >0? <BarChartComponente datos={datos}/>:<h2>No hay datos </h2>}
            
        </div>
    )
}
export default DistanciaCarga;