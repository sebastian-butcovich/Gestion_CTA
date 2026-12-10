import react, { useState, useEffect } from 'react'
import type { Filtro } from '@/interfaces/Bateria'
import './fechaHoraComponente.scss'
interface Props {
    filtroProps: Filtro
}
export function FechaHoraComponente({ filtroProps }: Props) {
    useEffect(() => {
    }, [filtroProps])
    return (
        <div className="padre-contenedor-principal">
            <div className="contenedor-principal">
                <p className="palabra-fecha">Fecha Inicio:</p>
                <div className="contenedor-fecha">
                    <p className="digito-fecha">{filtroProps.diaInicio}</p>
                    <p>/</p>
                    <p className="digito-fecha">{filtroProps.mesInicio}</p>
                    <p>/</p>
                    <p className="digito-fecha">{filtroProps.anioInicio}</p>
                    <p className="digito-space"> - </p>
                    <p className="digito-fecha">{filtroProps.hInicio}</p>
                    <p>:</p>
                    <p className="digito-fecha">{filtroProps.minutos}</p>                </div>       
            </div>
            <div className="contenedor-principal">
                <p className="palabra-fecha">Fecha Fin:</p>
                <div className="contenedor-fecha">
                    <p className="digito-fecha">{filtroProps.diaFin}</p>
                    <p>/</p>
                    <p className="digito-fecha">{filtroProps.mesFin}</p>
                    <p>/</p>
                    <p className="digito-fecha">{filtroProps.anioFin}</p>
                    <p className="digito-space"> - </p>
                    <p className="digito-fecha">{filtroProps.hFin}</p>
                    <p>:</p>
                    <p className="digito-fecha">{filtroProps.minutos}</p>
                </div>
            </div>
        
        </div>
    );
}