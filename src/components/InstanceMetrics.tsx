import React from "react"

interface InstanceMetric {
  label: string
  value: number | string
}

interface InstanceMetricsProps {
  instanceName: string
  metrics: InstanceMetric[]
}

export const InstanceMetrics: React.FC<InstanceMetricsProps> = ({ instanceName, metrics }) => {
  return (
    <div className="border rounded-lg p-4 mb-4 bg-white shadow-sm">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">{instanceName}</h3>
      <div className="space-y-2">
        {metrics.map((metric, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-sm text-gray-600">{metric.label}:</span>
            <span className="text-sm font-medium text-gray-900">{metric.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
