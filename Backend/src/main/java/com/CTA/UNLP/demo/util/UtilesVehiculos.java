package com.CTA.UNLP.demo.util;

import com.CTA.UNLP.demo.fileRequest.request.FiltroRequest;

public class UtilesVehiculos {
    public static boolean ValidarFiltro(FiltroRequest filtro){
        return (filtro.diaInicio() > 0
                && filtro.diaFin() > 0
                && filtro.mesInicio() > 0
                && filtro.mesFin() > 0
                && filtro.anioInicio() > 0
                && filtro.anioFin() > 0
                && filtro.diaInicio() <= filtro.diaFin()
                && filtro.mesInicio() <= filtro.mesFin()
                && filtro.anioInicio() <= filtro.anioFin());
    }
}
