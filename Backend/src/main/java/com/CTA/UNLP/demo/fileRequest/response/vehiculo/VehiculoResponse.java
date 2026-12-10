package com.CTA.UNLP.demo.fileRequest.response.vehiculo;

import com.CTA.UNLP.demo.modelo.bateria.Bateria;
import com.CTA.UNLP.demo.modelo.Ubicacion;

public record VehiculoResponse(
        Long id,
        String nombre,
        Bateria bateria,
        Ubicacion ubicacion
) {
}
