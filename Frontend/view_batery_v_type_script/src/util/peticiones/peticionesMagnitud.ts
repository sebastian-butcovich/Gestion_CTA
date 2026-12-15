import axios from "axios";
import { URL } from "@/configuraciones";
import type {FiltroInterface} from '@/interfaces/Bateria'
export async function obtenerMagnitudes(id: number) {
    try {
        const url = `${URL}magnitud`
        const response = await axios.get(url, { params: { "idBateria": id } });
        console.log(response)
        return response.data.magnitudFisicaResponses;
    } catch (error) {
        console.log(error);
        throw error;
    }
}
export async function obtenerMagnitudesFiltradas(id: number, f: FiltroInterface) {
    try {
        console.log("Llega filtro a la función obtenerMagnitudesFiltradas", f)
        const url = `${URL}magnitud/${id}`
        const response = await axios.post(url, f);
        return response.data.magnitudFisicaResponses;
    }catch (error) {
        console.log(error);
        throw error;
    }
}