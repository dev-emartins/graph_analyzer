import { FaArrowDown, FaArrowUp, FaCircle, FaCircleNotch, FaLayerGroup, FaLeaf, FaList, FaRedo, FaStar, FaTable, FaTasks, FaUserAltSlash } from "react-icons/fa"

const colorButtons = [
  { color: "blue", icon: <FaTable className="text-lg mb-2 block" />, label: "Visualizar Matriz" },
  { color: "green", icon: <FaList className="text-lg mb-2 block" />, label: "Lista de Adjacências" },
  { color: "purple", icon: <FaCircleNotch className="text-lg mb-2 block" />, label: "Contar Laços" },
  { color: "yellow", icon: <FaArrowUp className="text-lg mb-2 block" />, label: "Maior Grau" },
  { color: "red", icon: <FaArrowDown className="text-lg mb-2 block" />, label: "Menor Grau" },
  { color: "indigo", icon: <FaLayerGroup className="text-lg mb-2 block" />, label: "Verificar Multigrafo" },
  { color: "pink", icon: <FaCircle className="text-lg mb-2 block" />, label: "Grafo Simples" },
  { color: "teal", icon: <FaUserAltSlash className="text-lg mb-2 block" />, label: "Vértice Isolado" },
  { color: "cyan", icon: <FaLeaf className="text-lg mb-2 block" />, label: "Vértice Folha" },
  { color: "orange", icon: <FaStar className="text-lg mb-2 block" />, label: "Grafo Completo" }
]

const colorClasses = {
  blue: {
    bg: 'bg-blue-50',
    bgHover: 'hover:bg-blue-100',
    border: 'border-blue-100',
    text: 'text-blue-800'
  },
  green: {
    bg: 'bg-green-50',
    bgHover: 'hover:bg-green-100',
    border: 'border-green-100',
    text: 'text-green-800'
  },
  purple: {
    bg: 'bg-purple-50',
    bgHover: 'hover:bg-purple-100',
    border: 'border-purple-100',
    text: 'text-purple-800'
  },
  yellow: {
    bg: 'bg-yellow-50',
    bgHover: 'hover:bg-yellow-100',
    border: 'border-yellow-100',
    text: 'text-yellow-800'
  },
  red: {
    bg: 'bg-red-50',
    bgHover: 'hover:bg-red-100',
    border: 'border-red-100',
    text: 'text-red-800'
  },
  indigo: {
    bg: 'bg-indigo-50',
    bgHover: 'hover:bg-indigo-100',
    border: 'border-indigo-100',
    text: 'text-indigo-800'
  },
  pink: {
    bg: 'bg-pink-50',
    bgHover: 'hover:bg-pink-100',
    border: 'border-pink-100',
    text: 'text-pink-800'
  },
  teal: {
    bg: 'bg-teal-50',
    bgHover: 'hover:bg-teal-100',
    border: 'border-teal-100',
    text: 'text-teal-800'
  },
  cyan: {
    bg: 'bg-cyan-50',
    bgHover: 'hover:bg-cyan-100',
    border: 'border-cyan-100',
    text: 'text-cyan-800'
  },
  orange: {
    bg: 'bg-orange-50',
    bgHover: 'hover:bg-orange-100',
    border: 'border-orange-100',
    text: 'text-orange-800'
  }
}

function OperationsMenu({
  graphMatrix,
  vertices,
  graphType,
  onAddResult,
  onShowGraph,
  onShowAdjacencyList,
  onReset,
}) {
  const countLoops = () => {
    let sum = 0
    for (let i = 0; i < vertices; i++) {
      if (graphMatrix[i][i] >= 1) sum += graphMatrix[i][i]
    }
    return sum
  }

  const maxDegree = () => {
    const degrees = Array(vertices).fill(0)
    let max = 0
    for (let i = 0; i < vertices; i++) {
      for (let j = 0; j < vertices; j++) {
        if (i === j && graphMatrix[i][j] > 1) degrees[i] += graphMatrix[i][j]
        degrees[i] += graphMatrix[i][j]
      }
      if (max < degrees[i]) max = degrees[i]
    }
    return max
  }

  const minDegree = () => {
    const degrees = Array(vertices).fill(0)
    let min = Number.POSITIVE_INFINITY
    for (let i = 0; i < vertices; i++) {
      for (let j = 0; j < vertices; j++) {
        if (i === j && graphMatrix[i][j] > 1) degrees[i] += graphMatrix[i][j]
        degrees[i] += graphMatrix[i][j]
      }
      if (min > degrees[i]) min = degrees[i]
    }
    return min
  }

  const executeOption = (option) => {
    switch (option) {
      case 1:
        onShowGraph(
          "Matriz de Adjacência do Grafo",
          `A matriz abaixo representa as conexões entre os ${vertices} vértices do grafo.`,
        )
        break

      case 2:
        onShowAdjacencyList()
        onAddResult(
          "Lista de Adjacências",
          "A lista abaixo mostra todos os vértices adjacentes para cada vértice do grafo.",
          "list-alt",
          "green",
        )
        break

      case 3:
        const loopCount = countLoops()
        onAddResult("Contar Laços", `O grafo possui <strong>${loopCount}</strong> laço(s).`, "circle-notch", "purple")
        break

      case 4:
        const max = maxDegree()
        onAddResult("Maior Grau", `O maior grau encontrado é <strong>${max}</strong>.`, "arrow-up", "yellow")
        break

      case 5:
        const min = minDegree()
        onAddResult("Menor Grau", `O menor grau encontrado é <strong>${min}</strong>.`, "arrow-down", "red")
        break

      case 6:
        const hasLoops = countLoops() > 0
        const hasMultipleEdges = graphMatrix.some((row) => row.some((val) => val > 1))
        const isMulti = hasLoops || hasMultipleEdges
        onAddResult(
          "Verificar Multigrafo",
          `<strong>${isMulti ? "É um multigrafo" : "Não é um multigrafo"}</strong><br/>Laços: ${hasLoops ? "Sim" : "Não"}<br/>Múltiplas arestas: ${hasMultipleEdges ? "Sim" : "Não"}`,
          "layer-group",
          "indigo",
        )
        break

      case 7:
        const isSimple = countLoops() === 0 && !graphMatrix.some((row) => row.some((val) => val > 1))
        onAddResult(
          "Grafo Simples",
          `<strong>${isSimple ? "É um grafo simples" : "Não é um grafo simples"}</strong>`,
          "circle",
          "pink",
        )
        break

      case 8:
        const isolated = []
        for (let i = 0; i < vertices; i++) {
          let connections = 0
          for (let j = 0; j < vertices; j++) {
            if (i !== j && graphMatrix[i][j] > 0) connections++
          }
          if (connections === 0 && graphMatrix[i][i] === 0) isolated.push(i)
        }
        onAddResult(
          "Vértice Isolado",
          `Encontrados <strong>${isolated.length}</strong> vértice(s) isolado(s): ${isolated.length > 0 ? isolated.join(", ") : "Nenhum"}`,
          "user-alt-slash",
          "teal",
        )
        break

      case 9:
        const leaves = []
        for (let i = 0; i < vertices; i++) {
          let degree = 0
          for (let j = 0; j < vertices; j++) {
            if (graphMatrix[i][j] === 1) degree++
          }
          if (degree === 1) leaves.push(i)
        }
        onAddResult(
          "Vértice Folha",
          `Encontrados <strong>${leaves.length}</strong> vértice(s) folha: ${leaves.length > 0 ? leaves.join(", ") : "Nenhum"}`,
          "leaf",
          "cyan",
        )
        break

      case 10:
        let edgeCount = 0
        const expectedEdges = vertices * (vertices - 1)
        for (let i = 0; i < vertices; i++) {
          for (let j = 0; j < vertices; j++) {
            if (graphMatrix[i][j] > 0) edgeCount++
          }
        }
        const isComplete = edgeCount === expectedEdges
        onAddResult(
          "Grafo Completo",
          `<strong>${isComplete ? "É um grafo completo" : "Não é um grafo completo"}</strong>`,
          "star",
          "orange",
        )
        break
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 fade-in">
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        <FaTasks className="inline mr-2 text-orange-500" />
        Operações do Grafo
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {colorButtons.map((btn, idx) => {
          const classes = colorClasses[btn.color]
          return (
            <button
              key={idx}
              onClick={() => executeOption(idx + 1)}
              className={`menu-btn p-4 ${classes.bg} ${classes.bgHover} ${classes.border} ${classes.text} rounded-lg transition-all hover:scale-105 cursor-pointer`}
            >
              {btn.icon}
              <div className="font-medium text-sm">{btn.label}</div>
            </button>
          )
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <button
          onClick={onReset}
          className="w-full py-3 bg-gray-800 hover:bg-gray-900 text-white rounded-lg font-medium transition-colors"
        >          
          <FaRedo className="inline mr-2" />
          Reiniciar Sistema
        </button>
      </div>
    </div>
  )
}

export default OperationsMenu