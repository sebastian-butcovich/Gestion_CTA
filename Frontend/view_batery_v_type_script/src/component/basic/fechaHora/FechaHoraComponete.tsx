import react, { useState, useEffect } from 'react'
import { type FiltroInterface } from '@/interfaces/bateria'
import styles from './fechaHoraComponente.module.css'
interface Props {
    filtroProps: FiltroInterface
}
export function FechaHoraComponente({ filtroProps }: Props) {
    useEffect(() => {
    }, [filtroProps])
    const dosDigitos = (n:number)=>String(n).padStart(2,'0');

    const tieneInicio = filtroProps.diaInicio>0 &&
    filtroProps.mesInicio > 0 &&
    filtroProps.anioInicio > 0;

    const tieneFin = filtroProps.diaFin >0 
    && filtroProps.mesFin > 0 &&
    filtroProps.anioFin > 0
    return (
        <div className={styles.tarjetaResumen}>
            <div className={styles.filaFecha}>
                <p className={styles.etiquetaResumen}>
                    <span className={styles.puntoInicio}/>
                    Fecha Inicio
                </p>
                {tieneInicio ? (
                    <div className={styles.contenedorFecha}>
                        <span className={styles.digitoFecha}>{dosDigitos(filtroProps.diaInicio)}</span>
                        <span className={styles.separador}>/</span>
                          <span className={styles.digitoFecha}>{dosDigitos(filtroProps.mesInicio)}</span>
                        <span className={styles.separador}>/</span>
                          <span className={styles.digitoFecha}>{dosDigitos(filtroProps.anioInicio)}</span>
                        <span className={styles.digitoSpace}>.</span>
                          <span className={styles.digitoFecha}>{dosDigitos(filtroProps.hInicio)}</span>
                        <span className={styles.separador}>:</span>
                          <span className={styles.digitoFecha}>00</span>
                    </div>
                ):(<span className={styles.sinFiltro}>Sin definir</span>)}
            </div>
            <div className={styles.filaFecha}>
                <p className={styles.etiquetaResumen}>
                    <span className={styles.puntoFin}/>
                    Fecha Fin
                </p>
                {tieneFin ? (
                    <div className={styles.contenedorFecha}>
                          <span className={styles.digitoFecha}>{dosDigitos(filtroProps.diaFin)}</span>
                        <span className={styles.separador}>/</span>
                          <span className={styles.digitoFecha}>{dosDigitos(filtroProps.mesFin)}</span>
                        <span className={styles.separador}>/</span>
                          <span className={styles.digitoFecha}>{dosDigitos(filtroProps.anioFin)}</span>
                        <span className={styles.digitoSpace}>.</span>
                          <span className={styles.digitoFecha}>{dosDigitos(filtroProps.hFin)}</span>
                        <span className={styles.separador}>:</span>
                          <span className={styles.digitoFecha}>{dosDigitos(filtroProps.minutos)}</span>
                    </div>
                ):(<span className={styles.sinFiltro}>Sin definir</span>)}
            </div>
        </div>
    );
}