'use client'

import { useState } from 'react'
import { ChevronDown, ChevronRight, Search, Database, Brain, CheckCircle, XCircle, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ToolCall } from '@/types'

interface ToolCallDisplayProps {
  toolCall: ToolCall
}

const toolIcons = {
  search: Search,
  database: Database,
  brain: Brain,
  web_search: Search,
  news_search: Search,
  analyze: Database,
  decide: Brain,
  provide_answer: Brain,
  default: Database,
}

export function ToolCallDisplay({ toolCall }: ToolCallDisplayProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  const icon = toolIcons[toolCall.name as keyof typeof toolIcons] || toolIcons.default
  const Icon = icon

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div 
        className="flex items-center justify-between p-3 cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-2">
          <div className="p-1 bg-primary/10 rounded">
            <Icon className="h-3 w-3 text-primary" />
          </div>
          <span className="text-sm font-medium capitalize">
            {toolCall.name.replace('_', ' ')}
          </span>
          <span className="text-xs text-muted-foreground">
            • Tool Execution
          </span>
        </div>
        
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        )}
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-border p-3 space-y-3">
          {/* Arguments */}
          <div>
            <h4 className="text-xs font-medium text-muted-foreground mb-2">Arguments:</h4>
            <div className="bg-muted rounded p-2 text-xs font-mono overflow-x-auto">
              <pre className="whitespace-pre-wrap break-all">
                {JSON.stringify(toolCall.arguments, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}