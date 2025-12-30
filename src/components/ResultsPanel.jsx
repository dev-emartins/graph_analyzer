import { FaBroom, FaChartBar, FaList, FaSearch, FaThLarge, FaTable, FaCircleNotch, FaArrowUp, FaArrowDown, FaLayerGroup, FaCircle, FaUserAltSlash, FaLeaf, FaStar, FaListAlt} from "react-icons/fa"

const colorSchemes = {
  blue: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    icon: "text-blue-600",
  },
  green: {
    bg: "bg-green-50",
    border: "border-green-200",
    text: "text-green-800",
    icon: "text-green-600",
  },
  red: {
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-800",
    icon: "text-red-600",
  },
  purple: {
    bg: "bg-purple-50",
    border: "border-purple-200",
    text: "text-purple-800",
    icon: "text-purple-600",
  },
  yellow: {
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    text: "text-yellow-800",
    icon: "text-yellow-600",
  },
  indigo: {
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    text: "text-indigo-800",
    icon: "text-indigo-600",
  },
}

const iconMap = {
  "table": FaTable,
  "list-alt": FaListAlt,
  "circle-notch": FaCircleNotch,
  "arrow-up": FaArrowUp,
  "arrow-down": FaArrowDown,
  "layer-group": FaLayerGroup,
  "circle": FaCircle,
  "user-alt-slash": FaUserAltSlash,
  "leaf": FaLeaf,
  "star": FaStar,
  "search": FaSearch,
  "chart-bar": FaChartBar,
}

function ResultsPanel({
  results,
  viewMode,
  onToggleViewMode,
  onClearResults,
  showAdjacencyList,
  graphMatrix,
  vertices,
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6 fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          <FaChartBar className="inline mr-2 text-purple-500" />
          Resultados da Análise
        </h2>
        <div className="flex space-x-2">
          <button
            onClick={onClearResults}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors text-sm"
          >            
            <FaBroom className="inline mr-2" />
            Limpar
          </button>
          <button
            onClick={onToggleViewMode}
            className={`px-4 py-2 rounded-lg transition-colors text-sm ${
              viewMode === "cards"
                ? "bg-blue-100 hover:bg-blue-200 text-blue-800"
                : "bg-purple-100 hover:bg-purple-200 text-purple-800"
            }`}
          >            
            {
              viewMode === "cards" ?
              <FaList className="inline mr-2" /> 
              :
              <FaThLarge className="inline mr-2" />
            }
            Modo {viewMode === "cards" ? "Lista" : "Cartões"}
          </button>
        </div>
      </div>

      <div id="output" className="space-y-4 min-h-32">
        {results.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <FaSearch className="inline text-4xl mb-4" />
            <p className="text-lg">Execute uma operação para ver os resultados</p>
            <p className="text-sm mt-2">Use os botões abaixo para analisar o grafo</p>
          </div>
        ) : (
          results.map((result, idx) => {
            const colors = colorSchemes[result.color] || colorSchemes.blue
            const IconComponent = iconMap[result.icon] || FaSearch
            
            return viewMode === "cards" ? (
              <div key={idx} className={`result-card ${colors.bg} ${colors.border} border rounded-xl p-5 fade-in`}>
                <div className="flex items-start">
                  <div className="shrink-0">
                    <IconComponent className={`text-xl ${colors.icon}`} />
                  </div>
                  <div className="ml-4">
                    <h3 className={`font-bold text-lg mb-2 ${colors.text}`}>{result.title}</h3>
                    <div className={`${colors.text}`} dangerouslySetInnerHTML={{ __html: result.content }}></div>
                  </div>
                </div>
              </div>
            ) : (
              <div key={idx} className="mb-4 pb-4 border-b border-gray-200 last:border-b-0">
                <div className="flex items-center mb-2">
                  <IconComponent className={`${colors.icon} mr-2`} /> {/* Linha modificada */}
                  <h4 className={`font-bold ${colors.text}`}>{result.title}</h4>
                </div>
                <div className={`pl-6 ${colors.text}`} dangerouslySetInnerHTML={{ __html: result.content }}></div>
              </div>
            )
          })
        )}
      </div>

      {showAdjacencyList && (
        <div className="mt-6 border-t border-gray-200 pt-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            <FaList className="inline mr-2 text-green-600" />
            Lista de Adjacências
          </h3>
          <div className="bg-gray-50 p-4 rounded-lg space-y-3">
            {Array.from({ length: vertices }).map((_, i) => {
              const adjacents = []
              for (let j = 0; j < vertices; j++) {
                if (graphMatrix[i][j] > 0) {
                  for (let k = 0; k < graphMatrix[i][j]; k++) {
                    adjacents.push(j)
                  }
                }
              }
              return (
                <div key={i}>
                  <div className="font-bold mb-1 text-blue-700">Vértice {i}:</div>
                  <div className="flex flex-wrap gap-2 ml-4">
                    {adjacents.length > 0 ? (
                      adjacents.map((adj, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                          → {adj}
                        </span>
                      ))
                    ) : (
                      <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-sm">
                        Nenhum vértice adjacente
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default ResultsPanel