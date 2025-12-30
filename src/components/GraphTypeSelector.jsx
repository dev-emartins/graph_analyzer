import { FaArrowRight, FaArrowsAltH, FaProjectDiagram } from 'react-icons/fa'

function GraphTypeSelector({ onSelectType }) {
  return (
    <div className="w-full fade-in flex flex-col justify-between items-center min-h-100">
      <FaProjectDiagram className="text-5xl text-blue-500" />
      <h3 className="text-xl font-bold text-gray-800">Configurar Novo Grafo</h3>
      <p className="text-gray-600">Vamos configurar seu grafo passo a passo</p>

      <div className="w-full md:max-w-2xl flex flex-col gap-2 bg-blue-50 p-5 rounded-lg">
        <h4 className="font-bold text-blue-800">Como funciona:</h4>
        <ol className="flex flex-col gap-1.5 text-sm text-blue-700 list-decimal pl-5 text-left">
          <li>Selecione o tipo de grafo</li>
          <li>Defina o número de vértices</li>
          <li>Adicione as arestas com seus pesos</li>
        </ol>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
        <button
          onClick={() => onSelectType(1)}
          className="flex flex-col justify-center items-center p-4 bg-linear-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 border border-blue-200 rounded-xl text-blue-800 transition-all hover:scale-105 cursor-pointer"
        >
          <FaArrowRight className="text-3xl" />
          <div className="font-bold text-xl">Direcional</div>
          <div className="text-sm">Arestas com direção definida</div>
        </button>
        <button
          onClick={() => onSelectType(2)}
          className="flex flex-col justify-center items-center p-4 bg-linear-to-r from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 border border-green-200 rounded-xl text-green-800 transition-all hover:scale-105 cursor-pointer"
        >
          <FaArrowsAltH className="text-3xl" />
          <i className="fas fa-arrows-alt-h text-3xl"></i>
          <div className="font-bold text-xl">Não Direcional</div>
          <div className="text-sm">Arestas sem direção</div>
        </button>
      </div>
    </div>
  )
}

export default GraphTypeSelector