import { FaInfoCircle, FaRedo, FaSlidersH, FaTable } from "react-icons/fa"

function LeftPanel({ graphMatrix, vertices, graphType, onReset }) {
  const countEdges = () => {
    let count = 0
    for (let i = 0; i < vertices; i++) {
      for (let j = 0; j < vertices; j++) {
        if (graphMatrix[i][j] > 0) {
          count += graphMatrix[i][j]
        }
      }
    }
    if (graphType === 2) {
      count = Math.floor(count / 2)
    }
    return count
  }

  const typeText = graphType === 1 ? "Direcional" : "Não Direcional"

  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-xl shadow-md p-6 mb-6 fade-in">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          <FaSlidersH className="inline mr-2 text-blue-500" />
          Configuração do Grafo
        </h2>

        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <h3 className="font-bold text-blue-800 mb-2">
            <FaInfoCircle className="inline text-xl mr-2" />
            Informações do Grafo
          </h3>
          <div className="text-sm text-blue-700 space-y-1">
            <p>
              <span className="font-bold">Tipo:</span>{" "}
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">{typeText}</span>
            </p>
            <p>
              <span className="font-bold">Vértices:</span> {vertices}
            </p>
            <p>
              <span className="font-bold">Arestas:</span> {countEdges()}
            </p>
            <p>
              <span className="font-bold">Tamanho da Matriz:</span> {vertices} × {vertices}
            </p>
          </div>
        </div>

        <button
          onClick={onReset}
          className="w-full mt-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg font-medium transition-colors text-sm"
        >          
          <FaRedo className="inline mr-2" />
          Reiniciar Sistema
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 fade-in">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            <FaTable className="inline mr-2 text-green-500" />
            Matriz de Adjacência
          </h2>
          <span className="text-sm ml-2 text-gray-500">
            {vertices} × {vertices}
          </span>
        </div>
        <MatrixVisualization graphMatrix={graphMatrix} vertices={vertices} />
      </div>
    </div>
  )
}

function MatrixVisualization({ graphMatrix, vertices }) {
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <td className="w-10 h-10 text-center font-bold bg-gray-100 border border-gray-300"></td>
            {Array.from({ length: vertices }).map((_, i) => (
              <td key={i} className="w-10 h-10 text-center font-bold bg-gray-100 border border-gray-300">
                {i}
              </td>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: vertices }).map((_, i) => (
            <tr key={i}>
              <td className="w-10 h-10 text-center font-bold bg-gray-100 border border-gray-300">{i}</td>
              {Array.from({ length: vertices }).map((_, j) => {
                const cellValue = graphMatrix[i]?.[j] || 0
                const cellColor =
                  cellValue > 0 ? (cellValue > 1 ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800") : "bg-white"
                const isLoop = i === j && cellValue > 0
                const loopClass = isLoop ? "border-2 border-yellow-400" : ""

                return (
                  <td
                    key={j}
                    className={`w-10 h-10 text-center font-bold border border-gray-300 ${cellColor} ${loopClass}`}
                  >
                    {cellValue}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default LeftPanel