import React from 'react'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts'
import type {DescargaCarga} from '../../../interfaces/Bateria'
import "./barrasChart.scss"
//Recibe una lista de estos elementos 
export default function BarChartComponente(datos:DescargaCarga[]){
    return(
        <div className="contenedor-grafico-barras">
            <ResponsiveContainer className="contenedor-responsivo-grafico-barras">
                <BarChart
                    data={datos}
                    margin={{top:20, right:30, left:20, bottom:5}}>
                    <CartesianGrid strokeDasharray="3 3"/>
                    <XAxis dataKey="fechaEntrada"/>
                    <YAxis/>
                    <Tooltip/>
                    <Legend/>
                    <Bar dataKey="" fill="#8884d8" name="Descargas"/>
                    <Bar dataKey="" fill="#8884d8" name="Cargas"/>
                    <Bar dataKey="" fill="#8884d8" name="Diferencia-Descarga"/>
                    <Bar dataKey="" fill="#8884d8" name="Diferencia-Carga"/>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}