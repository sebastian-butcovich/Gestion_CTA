
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import BarChartComponente from '../../../../../component/graficos/barras/BarrasChart'
import {obtenerDescargasCargas} from '../../../../../util/peticiones/peticionesDescargaCarga'
import {type FiltroInterface, type DescargaCarga} from '../../../../../interfaces/Bateria'
import Filtro from '../../../../../component/filtro/Filtro'
import "./descargaCarga.scss"
export function DescargaCarga(){
    const [descargasCargas,setDescargasCargas] = useState<DescargaCarga[]>([])
    const [id, setId] = useState(-1);
    const location = useLocation()
    const [filtro,setFiltro] = useState<FiltroInterface>({
        minutos:0,
        hFin:0,
        hInicio:0,
        anioFin:0,
        anioInicio:0,
        diaInicio:0,
        diaFin:0,
        mesInicio:0,
        mesFin:0,
        tipo:""
    })
    async function obtenerDatos(){
        setId( location.state.id)
        setDescargasCargas(await obtenerDescargasCargas(location.state.id));
        console.log(descargasCargas);
    }
    const aplicarFiltro = async ()=>{}
    useEffect(()=>{
       obtenerDatos();
    },[])
    return (
    <div className="contenedor-descarga-cargas">
        <h1 className="titulo-descargas-cargas">Cliclos de Cargas - Descargas</h1>
        <Filtro filtro={filtro} aplicarFiltro={aplicarFiltro} setFiltro={setFiltro}/>
        <BarChartComponente datos={descargasCargas.length !=0? descargasCargas:[]}/>
    </div>)
}