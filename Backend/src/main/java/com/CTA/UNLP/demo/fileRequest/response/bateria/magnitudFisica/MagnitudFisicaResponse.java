package com.CTA.UNLP.demo.fileRequest.response.bateria.magnitudFisica;

import com.CTA.UNLP.demo.modelo.bateria.TipoMagnitud;

import java.util.Date;

public record MagnitudFisicaResponse(double valor, TipoMagnitud tipo, Date fecha, Long idBateria) {

}
