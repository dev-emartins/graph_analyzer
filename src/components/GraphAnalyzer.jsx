import { useState } from "react"
import LeftPanel from "./LeftPanel"
import ResultsPanel from "./ResultsPanel"
import OperationsMenu from "./OperationsMenu"

function GraphAnalyzer({ graphMatrix, vertices, graphType, onReset }) {
  const [results, setResults] = useState([])
  const [viewMode, setViewMode] = useState("cards")
  const [showAdjacencyList, setShowAdjacencyList] = useState(false)

  const addResult = (title, content, icon = "info-circle", color = "blue") => {
    setResults((prev) => [...prev, { title, content, icon, color }])
  }

  const clearResults = () => {
    setResults([])
    setShowAdjacencyList(false)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <LeftPanel graphMatrix={graphMatrix} vertices={vertices} graphType={graphType} onReset={onReset} />

      <div className="lg:col-span-2 space-y-6">
        <ResultsPanel
          results={results}
          viewMode={viewMode}
          onToggleViewMode={() => setViewMode(viewMode === "cards" ? "list" : "cards")}
          onClearResults={clearResults}
          showAdjacencyList={showAdjacencyList}
          graphMatrix={graphMatrix}
          vertices={vertices}
        />

        <OperationsMenu
          graphMatrix={graphMatrix}
          vertices={vertices}
          graphType={graphType}
          onAddResult={addResult}
          onShowGraph={(title, content) => {
            clearResults()
            addResult(title, content, "table", "green")
          }}
          onShowAdjacencyList={() => setShowAdjacencyList(true)}
          onReset={onReset}
        />
      </div>
    </div>
  )
}

export default GraphAnalyzer