import { useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import GraphSetup from "./components/GraphSetup"
import GraphAnalyzer from "./components/GraphAnalyzer"

function App() {
  const [graphMatrix, setGraphMatrix] = useState([])
  const [vertices, setVertices] = useState(null)
  const [graphType, setGraphType] = useState(null)

  const handleGraphSetup = (matrix, vertexCount, type) => {
    setGraphMatrix(matrix)
    setVertices(vertexCount)
    setGraphType(type)
  }

  const handleReset = () => {
    setGraphMatrix([])
    setVertices(null)
    setGraphType(null)
  }

  return (
    <>
      <Header />

      {vertices === null ? (
        <GraphSetup onSetupComplete={handleGraphSetup} />
      ) : (
        <GraphAnalyzer graphMatrix={graphMatrix} vertices={vertices} graphType={graphType} onReset={handleReset} />
      )}

      <Footer />        
    </>
  )
}

export default App