import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa"

function MessageAlert({ type, message }) {
  const isSuccess = type === "success"
  const bgColor = isSuccess ? "bg-green-50" : "bg-red-50"
  const borderColor = isSuccess ? "border-green-200" : "border-red-200"
  const textColor = isSuccess ? "text-green-800" : "text-red-800"
  const iconColor = isSuccess ? "text-green-600" : "text-red-600"

  return (
    <div className={`${bgColor} ${borderColor} border rounded-lg p-4`}>
      <div className="flex items-start">
        {
          isSuccess ? (
            <FaCheckCircle className={`inline text-xl ${iconColor} mr-3 mt-0.5`} />
          ) : (
            <FaExclamationCircle className={`inline text-xl ${iconColor} mr-3 mt-0.5`} />
          )
        }        
        <p className={`${textColor} font-medium`}>{message}</p>
      </div>
    </div>
  )
}

export default MessageAlert