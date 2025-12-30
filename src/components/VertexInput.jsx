import { useState } from "react"
import { FaCheck, FaChevronCircleLeft, FaSlidersH } from "react-icons/fa"

function VertexInput({ graphType, onVertexCount, onBack }) {
  const [input, setInput] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = () => {
    const count = Number.parseInt(input)
    if (isNaN(count) || count < 1) {
      setError("O grafo deve ter pelo menos 1 vértice.")
      return
    }
    onVertexCount(count)
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 fade-in max-w-md mx-auto">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        <FaSlidersH className="inline mr-2 text-blue-500" />
        Configuração do Grafo
      </h2>

      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-2">
          Informe o número de vértices do grafo {graphType === 1 ? "direcional" : "não direcional"}:
        </label>
        <div className="flex">
          <input
            type="number"
            min="0"
            value={input}
            onChange={(e) => {
              setInput(e.target.value)
              setError("")
            }}
            className="grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Digite um número"
          />
          <button
            onClick={handleSubmit}
            className="px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-r-lg transition-colors"
          >            
            <FaCheck className="block" />
          </button>
        </div>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </div>

      <button onClick={onBack} className="w-full py-2 bg-green-600 hover:bg-green-700 text-gray-50 hover:text-gray-100 transition-colors rounded-lg">
        <FaChevronCircleLeft className="inline mr-2" />
        Voltar
      </button>
    </div>
  )
}

export default VertexInput