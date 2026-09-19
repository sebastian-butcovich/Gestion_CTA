import React from "react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import BarChartComponente from '../../../../../component/graficos/barras/BarrasChart'
import "./descargaCarga.scss"
export function DescargaCarga(){
    return (
    <div className="contenedor-descarga-cargas">
        <h1 className="titulo-descargas-cargas">Descargas - Cargas</h1>
        {/* <BarChartComponente datos={}/> */}
    </div>)
}