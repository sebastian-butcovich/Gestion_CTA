import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import BarChartComponente from '../../../../../component/graficos/barras/BarrasChart'
import {obtenerDescargasCargas} from '../../../../../util/peticiones/peticionesDescargaCarga'
import {type DescargaCarga} from '../../../../../interfaces/bateria'
import Filtro from '../../../../../component/filtro/Filtro'
import { type FiltroInterface } from "../../../../../interfaces/bateria";
import "./descargaCarga.scss"
import {api} from './../../../../../util/peticiones/axiosClient'
import Swal from "sweetalert2";
export function DescargaCarga(){
    const [descargasCargas,setDescargasCargas] = useState<DescargaCarga[]>([])
    const [id, setId] = useState(-1);
    const location = useLocation()
    const [estoyFiltrando,setEstoyFiltrando] = useState<boolean>(false)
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
    const aplicarFiltro = async (filtro:FiltroInterface)=>{
        try{
            const response = await api.post<DescargaCarga[]|string>(`cargaDescarga/filtro/${id}`,filtro);
            if(response.status != 200 || typeof response.data === "string"){
                await Swal.fire({
                    "title":"No se obtuvieron las entradas filtradas",
                    "icon":"error",
                    "text":response.data.toString()
                });
                return;
            }
            console.log("que tiene response",response.data)
            response.data.map((descargaCarga)=>{
                descargaCarga.fechaEntrada = descargaCarga.fechaEntrada.split('T')[0];
            })
            setDescargasCargas(response.data)
        }catch(error){
            console.log("que tiene filtro",filtro)
        }

    }
    useEffect(()=>{
    if(estoyFiltrando){
        aplicarFiltro(filtro)
    }else{
        obtenerDatos()
    }
    },[estoyFiltrando])
    return (
    <div className="contenedor-descarga-cargas">
        <h1 className="titulo-descargas-cargas">Cliclos de Cargas - Descargas</h1>
        <Filtro filtro={filtro} aplicarFiltro={aplicarFiltro} setFiltro={setFiltro} 
        setEstoyFiltrando={setEstoyFiltrando}/>
        <BarChartComponente datos={descargasCargas.length !=0? descargasCargas:[]}/>
    </div>)
}