import axios from 'axios'
import {URL} from '../../configuraciones'
import type {DescargaCarga} from '../../interfaces/Bateria'
export async function obtenerDescargasCargas(id:number){
    const url = `${URL}cargaDescarga`
    const response = await axios.get<DescargaCarga[]>(url,{params:{"idBateria":id}})
    console.log(response.data)
    return response.data;
}