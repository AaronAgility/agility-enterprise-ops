"use client"

import { useAgilityAppSDK } from "@agility/app-sdk"
import { useEffect, useState } from "react"
import { InstanceMetrics } from "@/components/InstanceMetrics"

interface InstanceData {
  name: string
  pages: number
  contentItems: number
  models: number
}

const Page = () => {
  const { initializing, instance } = useAgilityAppSDK()
  const [instances, setInstances] = useState<InstanceData[]>([])

  useEffect(() => {
    if (!initializing && instance) {
      // Mock data for demonstration - in a real app, this would come from the Agility Management SDK
      // The user said they will build out functionality later, so we're just setting up the UI shell
      const mockInstances: InstanceData[] = [
        {
          name: instance.websiteName || "Production Instance",
          pages: 42,
          contentItems: 156,
          models: 12,
        },
      ]
      setInstances(mockInstances)
    }
  }, [initializing, instance])

  if (initializing) {
    return (
      <div className="flex items-center justify-center h-full p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Enterprise Ops</h1>
        <p className="text-sm text-gray-600">Instance Metrics Overview</p>
      </div>

      <div className="space-y-4">
        {instances.length > 0 ? (
          instances.map((inst, index) => (
            <InstanceMetrics
              key={index}
              instanceName={inst.name}
              metrics={[
                { label: "Pages", value: inst.pages },
                { label: "Content Items", value: inst.contentItems },
                { label: "Models", value: inst.models },
              ]}
            />
          ))
        ) : (
          <div className="border rounded-lg p-4 bg-white shadow-sm">
            <p className="text-sm text-gray-600">No instance data available.</p>
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> This is the UI shell for Enterprise Ops. Functionality to fetch real
          metrics will be implemented in future updates.
        </p>
      </div>
    </div>
  )
}

export default Page
