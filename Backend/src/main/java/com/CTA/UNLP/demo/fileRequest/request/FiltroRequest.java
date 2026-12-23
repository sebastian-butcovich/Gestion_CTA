package com.CTA.UNLP.demo.fileRequest.request;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;

public record FiltroRequest(
       int anioFin,
       int anioInicio,
       int diaFin,
       int diaInicio,
       int hFin,
       int hInicio,
       int mesFin,
       int mesInicio,
       int minutos,
       String tipo
) {
    public Date getFechaInicio(){
        LocalDateTime fi= LocalDateTime.of(anioInicio,mesInicio,diaInicio,hInicio,0,0);
        return Date.from(fi.atZone(ZoneId.systemDefault()).toInstant());
    }
    public Date getFechaFin(){
        LocalDateTime ff =  LocalDateTime.of(anioFin,mesFin,diaFin,hFin,59,0);
        return Date.from(ff.atZone(ZoneId.systemDefault()).toInstant());
    }
    public boolean ValidarFiltro(){
        return (diaInicio() <= 0
                || diaFin() <= 0
                || mesInicio() <= 0
                || mesFin() <= 0
                || anioInicio() <= 0
                || anioFin() <= 0
                || diaInicio() > diaFin()
                || mesInicio() > mesFin()
                || anioInicio() > anioFin());
    }
}
