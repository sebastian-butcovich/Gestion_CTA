
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import BarChartComponente from '../../../../../component/graficos/barras/BarrasChart'
import {obtenerDescargasCargas} from '../../../../../util/peticiones/peticionesDescargaCarga'
import type {DescargaCarga} from '../../../../../interfaces/Bateria'
import "./descargaCarga.scss"
export function DescargaCarga(){
    const [descargasCargas,setDescargasCargas] = useState<DescargaCarga[]>([])
    const [id, setId] = useState(-1);
     const location = useLocation()
    async function obtenerDatos(){
        setId( location.state.id)
        setDescargasCargas(await obtenerDescargasCargas(location.state.id));
        console.log(descargasCargas);
    }
    useEffect(()=>{
       obtenerDatos();
    },[])
    return (
    <div className="contenedor-descarga-cargas">
        <h1 className="titulo-descargas-cargas">Cliclos de Cargas - Descargas</h1>
        <BarChartComponente datos={descargasCargas.length !=0? descargasCargas:[]}/>
    </div>)
}