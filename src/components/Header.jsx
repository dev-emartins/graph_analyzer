import { FaProjectDiagram } from "react-icons/fa"
function Header() {
  return (
    <header className="w-full flex flex-col justify-center items-center gap-2">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 flex items-center gap-2">
        <FaProjectDiagram className="inline text-blue-600" />
        Analisador de Grafos
      </h1>
      <p className="text-gray-600">Crie e analise grafos representados por matriz de adjacência</p>
      <div className="w-24 h-1 bg-blue-500 rounded-full"></div>
    </header>
  )
}

export default Header