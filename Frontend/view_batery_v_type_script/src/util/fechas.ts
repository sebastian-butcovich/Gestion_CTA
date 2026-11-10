import type {Filtro} from '../interfaces/Bateria'
export function CalcularFechas(filtro:Filtro){
    const fechaHora = new Date();
    switch(filtro.tipo){
        case "Atras":{
            if(filtro.hInicio -1 < 0 && filtro.diaInicio == 1 && filtro.mesInicio == 1){
                //Me voy a la última hora del día anterior
                filtro.hInicio = 23;
                filtro.mesInicio = 12;
                filtro.diaInicio = 31;
                filtro.anioInicio = filtro.anioInicio-1;
            }else if(filtro.hInicio -1 < 0 && filtro.diaInicio == 1){
                //Cambio de mes
                filtro.hInicio = 23;
                filtro.hFin = 0;
                filtro.mesInicio = filtro.mesInicio -1;
                filtro.diaInicio =  determinarNumeroDeDias(filtro.mesInicio,filtro.anioInicio)
                filtro.diaFin = 1;
            }else if(filtro.hInicio - 1<0 && fechaHora.getHours() !=0){
                //Cambio de dia
                filtro.hInicio = 23;
                filtro.hFin = 0
                filtro.diaInicio =  filtro.diaFin-1;
            }else if(filtro.hInicio - 1 >=0){
                //Me muevo dentro del mismo día.
                filtro.hFin = filtro.hInicio;
                filtro.hInicio = filtro.hInicio-1;
                filtro.diaFin = filtro.diaInicio;
                filtro.mesFin = filtro.mesInicio;
                filtro.anioFin = filtro.anioInicio;
            }
            
            break;
        }
        case "Adelante":{
            if(
                filtro.hFin == 23 && filtro.mesInicio == 12 && 
            (
                    (filtro.diaInicio == 31 && determinarNumeroDeDias(filtro.mesInicio,filtro.anioInicio)==31)||
                    (filtro.diaInicio == 30 && determinarNumeroDeDias(filtro.mesInicio,filtro.anioInicio)==30)
                )){
                //Me voy a la última hora del día anterior
                filtro.hFin = 0;
                //Me voy a la 
                filtro.mesFin = 1;
                filtro.diaFin = 1;
                filtro.anioFin = filtro.anioInicio+1;
            }else if(filtro.hFin +1 > 23 && 
                (
                    (filtro.diaInicio == 31 && determinarNumeroDeDias(filtro.mesInicio,filtro.anioInicio)==31)||
                    (filtro.diaInicio == 30 && determinarNumeroDeDias(filtro.mesInicio,filtro.anioInicio)==30)
                ) 
            ){
                filtro.hInicio = 23;
                filtro.hFin = 0;
                filtro.mesFin +=1;
                filtro.diaInicio = determinarNumeroDeDias(filtro.mesInicio,filtro.anioInicio);
                filtro.diaFin =1; 
            }else if(filtro.hFin + 1>23 && fechaHora.getHours() !=0){
                filtro.hInicio = 23;
                filtro.hFin = 0;
                filtro.diaInicio = filtro.diaFin;
                filtro.diaFin +=1;
            }else if(filtro.hFin + 1 <= 23){
                filtro.hInicio = filtro.hFin
                filtro.hFin += 1
                filtro.diaInicio = filtro.diaFin;
                filtro.mesInicio = filtro.mesFin;
                filtro.anioInicio = filtro.anioFin;
            }
            break;
        }
    }
    return filtro;
}
export function determinarNumeroDeDias(mes:number,anio:number){
    switch(mes){
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:{
            return 31;
        }
        case 2:{
            //Año viciesto
            if(anio % 4 == 0){
                return 29;
            }
            return 28;
        }
        default:{
            return 30;
        }
    }
}