import React, { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { FiltroInterface } from '../../interfaces/bateria'
import styles from './filtro.module.css'
type FiltroProps = {
    filtro: FiltroInterface;
    setFiltro: React.Dispatch<React.SetStateAction<FiltroInterface>>;
    aplicarFiltro: (nuevoFiltro: FiltroInterface) => void;
    setEstoyFiltrando:Dispatch<SetStateAction<boolean>>;
}

function Filtro({ filtro, setFiltro, aplicarFiltro,setEstoyFiltrando }: FiltroProps) {
    const obtenerISO = (): string => {
        const hoy = new Date();
        const anio = hoy.getFullYear();
        const mes = String(hoy.getMonth() + 1).padStart(2, "0");
        const dia = String(hoy.getDate()).padStart(2, "0");
        return `${anio}-${mes}-${dia}`;
    }
    const desplazarDias = (fechaISO: string, dias: number): string => {
        const [anio, mes, dia] = fechaISO.split('-').map(Number);
        const fecha = new Date(anio, mes - 1, dia);
        fecha.setDate(fecha.getDate() + dias);

        const nuevoAnio = fecha.getFullYear();
        const nuevoMes = String(fecha.getMonth() + 1).padStart(2, "0");
        const nuevoDia = String(fecha.getDate()).padStart(2, "0");
        return `${nuevoAnio}-${nuevoMes}-${nuevoDia}`;
    }
    const [fechaInicio, setFechaInicio] = useState<string>(obtenerISO())
    const [fechaFin, setFechaFin] = useState<string>(obtenerISO());

    const actualizarYBuscar = (inicioISO: string, finISO: string) => {
        const [anioIn, mesIn, diaIn] = inicioISO.split('-').map(Number);
        const [anioFi, mesFi, diaFi] = finISO.split('-').map(Number);

        const nuevoFiltro: FiltroInterface = {
            ...filtro,
            minutos: 59,
            hInicio: 0,
            hFin: 23,
            diaInicio: diaIn,
            mesInicio: mesIn,
            anioInicio: anioIn,
            diaFin: diaFi,
            mesFin: mesFi,
            anioFin: anioFi,
            tipo: "Personalizado"
        };
        setFiltro(nuevoFiltro);
        setEstoyFiltrando(true);
        aplicarFiltro(nuevoFiltro);
    };
    const desplazarFecha = (dias: number) => {
        if (!fechaInicio || !fechaFin) return;

        const nuevaInicio = desplazarDias(fechaInicio, dias);
        const nuevaFin = desplazarDias(fechaFin, dias);
        console.log("Como cambian las fechas",nuevaInicio , nuevaFin)
        setFechaInicio(nuevaInicio);
        setFechaFin(nuevaFin);
        actualizarYBuscar(nuevaInicio, nuevaFin);
    }
    const limpiarFechas = () => {
        const hoy = obtenerISO();
        setFechaInicio(hoy);
        setFechaFin(hoy);

        const filtroVacio: FiltroInterface = {
            minutos: 0,
            hInicio: 0,
            hFin: 0,
            diaInicio: 0,
            diaFin: 0,
            mesInicio: 0,
            mesFin: 0,
            anioInicio: 0,
            anioFin: 0,
            tipo: ""
        }
        setFiltro(filtroVacio);
        setEstoyFiltrando(false);
        aplicarFiltro(filtroVacio);
    }
    return <div
        className={styles.contenedor}>
        <button
            type="button"
            onClick={() => desplazarFecha(-1)}
            title="Retroceder un día"
            className={styles.botonNavegacion}
        >
            <span>←</span> Día anterior
        </button>
        <div className={styles.grupoCampo}>
            <label htmlFor="fecha-inicio" className={styles.etiqueta}>
                Desde:
            </label>
            <input
                id="fecha-inicio"
                type="date"
                value={fechaInicio}
                max={fechaFin}
                onChange={(e) => {
                    const val = e.target.value;
                    setFechaInicio(val);
                    if (val && fechaInicio && fechaFin) {
                        setFechaFin(val)
                    }
                }}
                className={styles.inputFecha}
            />
        </div>
        <div className={styles.grupoCampo}>
            <label htmlFor="fecha-fin" className={styles.etiqueta}>
                Hasta:
            </label>
            <input 
            id="fecha-fin"
            type="date"
            value={fechaFin}
            min={fechaInicio}
            onChange={(e)=>setFechaFin(e.target.value)}
            className={styles.inputFecha}/>
        </div>
        <button
        type="button"
        onClick={()=>desplazarFecha(1)}
        title="Avanzar un día"
        className={styles.botonNavegacion}>
            Día siguiente <span>→</span>
        </button>
        <div className={styles.acciones}>
            <button
            type="button"
            onClick={()=>actualizarYBuscar(fechaInicio,fechaFin)}
            disabled={!fechaInicio || !fechaFin}
            className={styles.botonFiltrar}>
                Filtrar
            </button>
            {filtro.tipo !== "" && (
                <button
                type="button"
                onClick={limpiarFechas}
                className={styles.botonLimpiar}>
                    Limpiar
                </button>
            )}
        </div>
    </div>
}
export default Filtro;