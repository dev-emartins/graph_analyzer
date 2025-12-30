import { useState } from "react"
import GraphTypeSelector from "./GraphTypeSelector"
import VertexInput from "./VertexInput"
import EdgeInput from "./EdgeInput"

function GraphSetup({ onSetupComplete }) {
  const [step, setStep] = useState("type")
  const [graphType, setGraphType] = useState(null)
  const [vertices, setVertices] = useState(null)
  const [graphMatrix, setGraphMatrix] = useState([])

  const handleTypeSelect = (type) => {
    setGraphType(type)
    setStep("vertices")
  }

  const handleVertexCount = (count) => {
    setVertices(count)
    setGraphMatrix(
      Array(count)
        .fill(null)
        .map(() => Array(count).fill(0)),
    )
    setStep("edges")
  }

  const handleEdgesComplete = (matrix) => {
    onSetupComplete(matrix, vertices, graphType)
  }

  if (step === "type" || graphType === null) {
    return <GraphTypeSelector onSelectType={handleTypeSelect} />
  }

  if (step === "vertices" || vertices === null) {
    return (
      <VertexInput
        graphType={graphType}
        onVertexCount={handleVertexCount}
        onBack={() => {
          setGraphType(null)
          setStep("type")
        }}
      />
    )
  }

  return (
    <EdgeInput
      graphMatrix={graphMatrix}
      setGraphMatrix={setGraphMatrix}
      vertices={vertices}
      graphType={graphType}
      onEdgesComplete={handleEdgesComplete}
      onBack={() => {
        setVertices(null)
        setStep("vertices")
      }}
    />
  )
}

export default GraphSetup