import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts'
import type {DescargaCarga} from '../../../interfaces/Bateria'
import "./barrasChart.scss"
//Recibe una lista de estos elementos 
interface BarCharProps{
    datos:DescargaCarga[]
}
export default function BarChartComponente(props:BarCharProps){
    function formatearFechaX(fecha:string){
        if(!fecha) return '';
        const partes = fecha.split(' ');
        console.log("partes",partes)
        return partes.length>1 ? partes[0].substring(0,12): fecha;
    }
    return (
        <div className="contenedor-grafico-barras">
            <ResponsiveContainer className="contenedor-responsivo-grafico-barras">
                <BarChart
                    data={props.datos}
                    margin={{ top: 20, right: 30, left: 10, bottom: 25 }}
                >
                    {/* Grilla horizontal sutil */}
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />

                    {/* Eje X estilizado y limpio */}
                    <XAxis 
                        dataKey="fechaEntrada" 
                        stroke="#64748b" 
                        fontSize={11}
                        tickFormatter={formatearFechaX}
                        tick={{ fill: '#94a3b8' }}
                        angle={-20}
                        textAnchor="end"
                    />

                    {/* Eje Y suave */}
                    <YAxis 
                        stroke="#64748b" 
                        fontSize={11}
                        tick={{ fill: '#94a3b8' }}
                    />

                    {/* Tooltip moderno emergente */}
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: "#0f172a", 
                            border: "1px solid #334155", 
                            borderRadius: "8px",
                            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)",
                            color: "#f8fafc"
                        }} 
                        itemStyle={{ padding: "2px 0" }}
                        labelStyle={{ color: "#94a3b8", fontWeight: "bold", marginBottom: "4px" }} 
                    />

                    {/* Leyenda estilizada */}
                    <Legend wrapperStyle={{ paddingTop: '15px', fontSize: '12px' }} />

                    {/* Barras con esquinas redondeadas y nueva paleta */}
                    <Bar 
                        dataKey="carga" 
                        fill="#3b82f6" 
                        name="Descargas" 
                        radius={[4, 4, 0, 0]} 
                    />
                    <Bar 
                        dataKey="descarga" 
                        fill="#22c55e" 
                        name="Cargas" 
                        radius={[4, 4, 0, 0]} 
                    />
                    <Bar 
                        dataKey="diferenciaDescarga" 
                        fill="#ef4444" 
                        name="Diferencia-Descarga" 
                        radius={[4, 4, 0, 0]} 
                    />
                    <Bar 
                        dataKey="diferenciaCarga" 
                        fill="#06b6d4" 
                        name="Diferencia-Carga" 
                        radius={[4, 4, 0, 0]} 
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}