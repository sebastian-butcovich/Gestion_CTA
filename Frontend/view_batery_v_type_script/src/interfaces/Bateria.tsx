export interface DescargaCarga {
    fechaEntrada:string,
    fechaInicioDescarga:string,
    fechaFinDescarga:string
    descarga:number,
    fechaInicioCarga:string,
    fechaFinCarga:string
    carga:number,
    diferenciaDescarga:number,
    diferenciaCarga:number
    bateriaId:number
}
export interface FiltroInterface {
    minutos: number
    hInicio: number;
    hFin: number;
    diaInicio: number,
    diaFin: number,
    mesInicio: number,
    mesFin: number,
    anioInicio: number,
    anioFin: number,
    tipo:string
}