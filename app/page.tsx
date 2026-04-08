"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  GraduationCap,
  Briefcase,
  TrendingDown,
  DollarSign,
  Users,
  Building2,
  Target,
  Lightbulb,
  BarChart3,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  CartesianGrid,
} from "recharts"

// Data for the funnel chart
const funnelData = [
  { stage: "Matrícula", women: 48, men: 52 },
  { stage: "Egreso Titulado", women: 45, men: 55 },
  { stage: "Primer Empleo Formal", women: 36, men: 64 },
  { stage: "Mandos Medios", women: 18, men: 82 },
  { stage: "Alta Dirección", women: 8, men: 92 },
]

// Data for the retention analysis
const retentionData = [
  { year: "Año 1", women: 100, men: 100 },
  { year: "Año 2", women: 88, men: 96 },
  { year: "Año 3", women: 72, men: 90 },
  { year: "Año 4", women: 60, men: 85 },
  { year: "Año 5", women: 50, men: 82 },
  { year: "Año 6", women: 42, men: 79 },
  { year: "Año 7", women: 35, men: 77 },
  { year: "Año 8", women: 30, men: 75 },
  { year: "Año 9", women: 26, men: 73 },
  { year: "Año 10", women: 22, men: 71 },
  { year: "Año 11", women: 19, men: 69 },
  { year: "Año 12", women: 16, men: 68 },
  { year: "Año 13", women: 14, men: 67 },
  { year: "Año 14", women: 13, men: 66 },
  { year: "Año 15", women: 12, men: 65 },
]

// Data for the careers table
const careersData = [
  { rank: 1, career: "Medicina de especialidad", salary: "$35,033", womenPercent: "38%", gap: "24%" },
  { rank: 2, career: "Finanzas y banca", salary: "$28,336", womenPercent: "46%", gap: "18%" },
  { rank: 3, career: "Ing. en electrónica", salary: "$22,877", womenPercent: "11%", gap: "29%" },
  { rank: 4, career: "Arquitectura y urbanismo", salary: "$22,652", womenPercent: "31%", gap: "22%" },
  { rank: 5, career: "Ing. mecánica", salary: "$21,869", womenPercent: "9%", gap: "33%" },
]

// KPI data
const kpiData = [
  {
    title: "Mujeres en Matrícula Top 50",
    value: "48%",
    trend: "+1% vs 2020",
    description: "Participación inicial en carreras rentables.",
    icon: GraduationCap,
    trendPositive: true,
  },
  {
    title: "Mujeres en Alta Dirección",
    value: "8%",
    trend: "-1.5% vs 2020",
    description: "Drástica caída en puestos C-Level.",
    icon: Briefcase,
    trendPositive: false,
  },
  {
    title: "Brecha Salarial (Top 50)",
    value: "22.5%",
    trend: "Estancada",
    description: "Diferencia de ingresos por el mismo rol.",
    icon: TrendingDown,
    trendPositive: false,
  },
  {
    title: "Pérdida de PIB Estimada",
    value: "$400B MXN",
    trend: "Anual",
    description: "Impacto económico por exclusión laboral.",
    icon: DollarSign,
    trendPositive: false,
  },
]

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col gap-4">
            <Badge className="w-fit bg-indigo-100 text-indigo-700 border-indigo-200 hover:bg-indigo-100">
              Datatón DAT4CCIÓN 2026
            </Badge>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-indigo-900 tracking-tight text-balance">
                El Filtro Invisible
              </h1>
              <p className="mt-2 text-slate-600 max-w-3xl text-pretty">
                Fuga de Talento Femenino en las Carreras Mejor Pagadas de México. Un análisis de los datos del IMCO que revela la exclusión sistemática en los sectores de mayor rentabilidad.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        {/* Executive Summary - Fundamentos de la Propuesta */}
        <section aria-labelledby="fundamentos-heading">
          <h2 id="fundamentos-heading" className="text-2xl font-bold text-indigo-900 mb-6">
            Fundamentos de la Propuesta
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Card 1: Relevancia */}
            <Card className="bg-indigo-50/50 border-indigo-100 shadow-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <Target className="h-5 w-5 text-indigo-700" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-indigo-900">
                    Relevancia del Tema
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 leading-relaxed">
                  Aborda la barrera del Trabajo Remunerado auditando el acceso a la riqueza. Mapea la participación femenina exclusivamente en las 50 carreras con mejores salarios promedio de México (datos IMCO/ENOE), evidenciando en qué etapa exacta las mujeres son excluidas de los sectores altamente lucrativos.
                </p>
              </CardContent>
            </Card>

            {/* Card 2: Utilidad e Impacto */}
            <Card className="bg-pink-50/50 border-pink-100 shadow-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-pink-100 rounded-lg">
                    <Lightbulb className="h-5 w-5 text-pink-700" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-indigo-900">
                    Utilidad e Impacto
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 leading-relaxed">
                  Desmantela la segregación ocupacional. Beneficia a la STPS y universidades al proporcionar evidencia estadística irrefutable para enfocar becas y políticas de retención corporativa exactamente en el eslabón donde ocurre la fuga de talento, asegurando un retorno de inversión social.
                </p>
              </CardContent>
            </Card>

            {/* Card 3: Innovación Analítica */}
            <Card className="bg-slate-50/80 border-slate-200 shadow-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-200 rounded-lg">
                    <BarChart3 className="h-5 w-5 text-slate-700" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-indigo-900">
                    Innovación Analítica
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 leading-relaxed">
                  Cruza microdatos de empleabilidad con modelos de &quot;Análisis de Supervivencia&quot; (Survival Analysis). A nivel técnico, delega el procesamiento intensivo al navegador mediante tecnologías web modernas, permitiendo simulaciones fluidas en tiempo real sin los altos costos de infraestructura en la nube.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* KPIs Section */}
        <section aria-labelledby="kpi-heading">
          <h2 id="kpi-heading" className="sr-only">Indicadores Clave de Desempeño</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiData.map((kpi) => (
              <Card key={kpi.title} className="bg-white border-slate-200 shadow-sm">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <kpi.icon className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        kpi.trendPositive
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-pink-100 text-pink-700"
                      }`}
                    >
                      {kpi.trend}
                    </span>
                  </div>
                  <CardTitle className="text-sm font-medium text-slate-600 mt-2">
                    {kpi.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-3xl font-bold text-indigo-900">{kpi.value}</p>
                  <CardDescription className="mt-1 text-slate-500">
                    {kpi.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Charts Section */}
        <section aria-labelledby="charts-heading" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <h2 id="charts-heading" className="sr-only">Visualizaciones de Datos</h2>
          
          {/* Funnel Chart */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                <CardTitle className="text-lg font-semibold text-indigo-900">
                  El Embudo de la Deserción
                </CardTitle>
              </div>
              <CardDescription className="text-slate-500">
                Trayectoria profesional: proporción de mujeres vs hombres
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={funnelData}
                    layout="vertical"
                    margin={{ top: 10, right: 30, left: 100, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" domain={[0, 100]} tickFormatter={(value) => `${value}%`} stroke="#64748b" />
                    <YAxis type="category" dataKey="stage" stroke="#64748b" tick={{ fontSize: 12 }} width={90} />
                    <Tooltip
                      formatter={(value: number) => [`${value}%`, ""]}
                      contentStyle={{ backgroundColor: "white", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                    />
                    <Legend />
                    <Bar dataKey="women" name="Mujeres" stackId="a" fill="#ec4899" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="men" name="Hombres" stackId="a" fill="#94a3b8" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Retention Line Chart */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                <CardTitle className="text-lg font-semibold text-indigo-900">
                  Análisis de Retención a 15 Años
                </CardTitle>
              </div>
              <CardDescription className="text-slate-500">
                Carreras STEM: porcentaje de retención laboral
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={retentionData}
                    margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year" stroke="#64748b" tick={{ fontSize: 11 }} interval={1} />
                    <YAxis domain={[0, 100]} tickFormatter={(value) => `${value}%`} stroke="#64748b" />
                    <Tooltip
                      formatter={(value: number) => [`${value}%`, ""]}
                      contentStyle={{ backgroundColor: "white", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="women"
                      name="Mujeres"
                      stroke="#db2777"
                      strokeWidth={3}
                      dot={{ fill: "#db2777", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="men"
                      name="Hombres"
                      stroke="#64748b"
                      strokeWidth={3}
                      dot={{ fill: "#64748b", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Table Section */}
        <section aria-labelledby="table-heading">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                <CardTitle className="text-lg font-semibold text-indigo-900">
                  Directorio Top 50: Carreras Mejor Pagadas
                </CardTitle>
              </div>
              <CardDescription className="text-slate-500">
                Datos del IMCO: salario promedio mensual, participación femenina y brecha salarial
              </CardDescription>
            </CardHeader>
            <CardContent>
              <h2 id="table-heading" className="sr-only">Tabla de Carreras Mejor Pagadas</h2>
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50 hover:bg-slate-50">
                    <TableHead className="font-semibold text-indigo-900">Rank</TableHead>
                    <TableHead className="font-semibold text-indigo-900">Carrera</TableHead>
                    <TableHead className="font-semibold text-indigo-900">Salario Promedio</TableHead>
                    <TableHead className="font-semibold text-indigo-900">% Mujeres</TableHead>
                    <TableHead className="font-semibold text-indigo-900">Brecha Salarial</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {careersData.map((item) => (
                    <TableRow key={item.rank} className="hover:bg-slate-50">
                      <TableCell className="font-medium text-indigo-700">{item.rank}</TableCell>
                      <TableCell className="text-slate-700">{item.career}</TableCell>
                      <TableCell className="text-slate-700 font-medium">{item.salary}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          parseInt(item.womenPercent) < 20 
                            ? "bg-pink-100 text-pink-800" 
                            : parseInt(item.womenPercent) < 40 
                            ? "bg-amber-100 text-amber-800" 
                            : "bg-emerald-100 text-emerald-800"
                        }`}>
                          {item.womenPercent}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          parseInt(item.gap) > 25 
                            ? "bg-pink-100 text-pink-800" 
                            : parseInt(item.gap) > 20 
                            ? "bg-amber-100 text-amber-800" 
                            : "bg-slate-100 text-slate-700"
                        }`}>
                          {item.gap}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-slate-500 py-6 border-t border-slate-200 mt-4">
          <p>
            Fuentes: Instituto Mexicano para la Competitividad (IMCO), Encuesta Nacional de Ocupación y Empleo (ENOE)
          </p>
          <p className="mt-1">
            Datatón ONU Mujeres · DAT4CCIÓN 2026
          </p>
        </footer>
      </main>
    </div>
  )
}
