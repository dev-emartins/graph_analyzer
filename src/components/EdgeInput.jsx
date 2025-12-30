import { useState } from "react"
import MessageAlert from "./MessageAlert"
import { FaCheck, FaChevronCircleLeft, FaPlus } from "react-icons/fa"

function EdgeInput({ graphMatrix, setGraphMatrix, vertices, graphType, onEdgesComplete, onBack }) {
  const [step, setStep] = useState("origin")
  const [origin, setOrigin] = useState("")
  const [destination, setDestination] = useState("")
  const [weight, setWeight] = useState("")
  const [message, setMessage] = useState(null)
  const [error, setError] = useState("")

  const handleOriginSubmit = () => {
    const v = Number.parseInt(origin)
    if (isNaN(v) || v < 0 || v >= vertices) {
      setError(`Vértice inválido. Deve estar entre 0 e ${vertices - 1}.`)
      return
    }
    setError("")
    setStep("destination")
  }

  const handleDestinationSubmit = () => {
    const v = Number.parseInt(destination)
    if (isNaN(v) || v < 0 || v >= vertices) {
      setError(`Vértice inválido. Deve estar entre 0 e ${vertices - 1}.`)
      return
    }
    setError("")
    setStep("weight")
  }

  const handleWeightSubmit = () => {
    const w = Number.parseInt(weight)
    if (isNaN(w) || w < 0) {
      setError("O peso deve ser um número não negativo.")
      return
    }

    const newMatrix = graphMatrix.map((row) => [...row])
    const a1 = Number.parseInt(origin)
    const a2 = Number.parseInt(destination)

    if (w > 0) {
      if (graphType === 2) {
        newMatrix[a1][a2] = w
        newMatrix[a2][a1] = w
      } else {
        newMatrix[a1][a2] = w
      }
    }

    setGraphMatrix(newMatrix)
    setMessage({
      type: "success",
      text: `Aresta ${graphType === 1 ? `${a1} → ${a2}` : `${a1} — ${a2}`} com peso ${w} adicionada com sucesso!`,
    })

    setOrigin("")
    setDestination("")
    setWeight("")
    setError("")
    setStep("origin")
  }

  const handleAddMore = (more) => {
    if (!more) {
      onEdgesComplete(graphMatrix)
    }
  }

  if (message && step === "origin") {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 fade-in max-w-md mx-auto">
        <MessageAlert type={message.type} message={message.text} />
        <div className="mt-6 space-y-3">
          <button
            onClick={() => {
              setMessage(null)
              handleAddMore(true)
            }}
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >            
            <FaPlus className="inline mr-2" />
            Adicionar Outra Aresta
          </button>
          <button
            onClick={() => {
              setMessage(null)
              handleAddMore(false)
            }}
            className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
          >            
            <FaCheck className="inline mr-2" />
            Finalizar
          </button>
        </div>
      </div>
    )
  }

  const renderInput = () => {
    if (step === "origin") {
      return (
        <>
          <label className="block text-gray-700 font-medium mb-2">Vértice de origem:</label>
          <div className="flex">
            <input
              type="number"
              min="0"
              value={origin}
              onChange={(e) => {
                setOrigin(e.target.value)
                setError("")
              }}
              className="grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Digite um número"
            />
            <button
              onClick={handleOriginSubmit}
              className="px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-r-lg"
            >
              <FaCheck className="block" />
            </button>
          </div>
        </>
      )
    }

    if (step === "destination") {
      return (
        <>
          <label className="block text-gray-700 font-medium mb-2">Vértice de destino:</label>
          <div className="flex">
            <input
              type="number"
              min="0"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value)
                setError("")
              }}
              className="grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Digite um número"
            />
            <button
              onClick={handleDestinationSubmit}
              className="px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-r-lg"
            >
              <FaCheck className="block" />
            </button>
          </div>
        </>
      )
    }

    return (
      <>
        <label className="block text-gray-700 font-medium mb-2">
          Peso da aresta {graphType === 1 ? `${origin} → ${destination}` : `${origin} — ${destination}`}:
        </label>
        <div className="flex">
          <input
            type="number"
            min="0"
            value={weight}
            onChange={(e) => {
              setWeight(e.target.value)
              setError("")
            }}
            className="grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Digite um número"
          />
          <button
            onClick={handleWeightSubmit}
            className="px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-r-lg"
          >
            <FaCheck className="block" />
          </button>
        </div>
      </>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 fade-in max-w-md mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">Adicionar Arestas</h3>
        <span className="text-sm text-gray-500">
          {vertices} vértices (0 a {vertices - 1})
        </span>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg mb-4">
        <p className="text-sm text-gray-700 mb-2">Instruções:</p>
        <ul className="text-xs text-gray-600 list-disc pl-5">
          <li>Digite os vértices de origem e destino</li>
          <li>Informe o peso da aresta (1 para aresta simples)</li>
          <li>Para laços, use o mesmo vértice como origem e destino</li>
        </ul>
      </div>

      <div className="mb-4">
        {renderInput()}
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </div>

      <button onClick={onBack} className="w-full py-2 bg-green-600 hover:bg-green-700 text-gray-50 hover:text-gray-100 transition-colors rounded-lg">
        <FaChevronCircleLeft className="inline mr-2" />
        Voltar
      </button>
    </div>
  )
}

export default EdgeInput