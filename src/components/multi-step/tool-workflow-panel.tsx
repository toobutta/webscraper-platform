'use client'

import { CheckCircle, Clock, XCircle, Play, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ToolWorkflow } from '@/types'

interface ToolWorkflowPanelProps {
  workflow: ToolWorkflow
}

export function ToolWorkflowPanel({ workflow }: ToolWorkflowPanelProps) {
  const getStepIcon = (step: any, index: number) => {
    const isCurrent = workflow.currentStep === index
    const isCompleted = step.status === 'completed'
    const isFailed = step.status === 'failed'
    const isActive = step.status === 'active'

    if (isCompleted) {
      return <CheckCircle className="h-4 w-4 text-green-500" />
    }
    if (isFailed) {
      return <XCircle className="h-4 w-4 text-red-500" />
    }
    if (isActive || isCurrent) {
      return <Loader2 className="h-4 w-4 text-primary animate-spin" />
    }
    return <div className="h-4 w-4 rounded-full border-2 border-muted-foreground" />
  }

  const getStepTime = (step: any) => {
    if (step.startTime) {
      const start = new Date(step.startTime)
      const end = step.endTime ? new Date(step.endTime) : new Date()
      const duration = Math.round((end.getTime() - start.getTime()) / 1000)
      return `${duration}s`
    }
    return null
  }

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h3 className="text-sm font-semibold flex items-center space-x-2">
          <Play className="h-4 w-4" />
          <span>Workflow Progress</span>
        </h3>
        <div className="mt-2">
          <div className="text-xs text-muted-foreground">
            Step {workflow.currentStep + 1} of {workflow.steps.length}
          </div>
          <div className="w-full bg-muted rounded-full h-1.5 mt-1">
            <div 
              className="bg-primary h-1.5 rounded-full transition-all duration-300"
              style={{ 
                width: `${((workflow.currentStep + 1) / workflow.steps.length) * 100}%` 
              }}
            />
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {workflow.steps.map((step, index) => (
          <div 
            key={step.id}
            className={cn(
              "relative pl-8 pb-4 border-l-2",
              index === workflow.currentStep && "border-primary",
              index < workflow.currentStep && "border-green-500",
              index > workflow.currentStep && "border-muted"
            )}
          >
            {/* Step Icon */}
            <div className="absolute -left-2 top-0">
              {getStepIcon(step, index)}
            </div>

            {/* Step Content */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium capitalize">
                  {step.name.replace('_', ' ')}
                </h4>
                <div className="flex items-center space-x-2">
                  {getStepTime(step) && (
                    <span className="text-xs text-muted-foreground">
                      {getStepTime(step)}
                    </span>
                  )}
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center space-x-2">
                <span className={cn(
                  "text-xs px-2 py-1 rounded-full",
                  step.status === 'completed' && "bg-green-500/10 text-green-700 dark:text-green-400",
                  step.status === 'active' && "bg-primary/10 text-primary",
                  step.status === 'failed' && "bg-red-500/10 text-red-700 dark:text-red-400",
                  step.status === 'pending' && "bg-muted text-muted-foreground"
                )}>
                  {step.status}
                </span>
              </div>

              {/* Result/Error */}
              {step.result && step.status === 'completed' && (
                <div className="bg-muted/50 rounded p-2 text-xs">
                  <div className="text-muted-foreground mb-1">Result:</div>
                  <div className="font-mono">
                    {typeof step.result === 'string' 
                      ? step.result.slice(0, 200) + (step.result.length > 200 ? '...' : '')
                      : JSON.stringify(step.result).slice(0, 200) + '...'
                    }
                  </div>
                </div>
              )}

              {step.error && step.status === 'failed' && (
                <div className="bg-red-500/10 border border-red-500/20 rounded p-2 text-xs text-red-700 dark:text-red-400">
                  <div className="font-medium mb-1">Error:</div>
                  <div className="font-mono">{step.error}</div>
                </div>
              )}
            </div>

            {/* Connector Line */}
            {index < workflow.steps.length - 1 && (
              <div className={cn(
                "absolute -bottom-0 left-[-2px] w-0.5 h-4",
                index < workflow.currentStep ? "bg-green-500" : "bg-muted"
              )} />
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className={cn(
          "text-xs text-center",
          workflow.status === 'completed' && "text-green-600 dark:text-green-400",
          workflow.status === 'failed' && "text-red-600 dark:text-red-400",
          workflow.status === 'running' && "text-primary",
          workflow.status === 'idle' && "text-muted-foreground"
        )}>
          {workflow.status === 'completed' && 'Workflow completed successfully'}
          {workflow.status === 'failed' && 'Workflow failed'}
          {workflow.status === 'running' && 'Processing...'}
          {workflow.status === 'idle' && 'Ready to start'}
        </div>
      </div>
    </div>
  )
}