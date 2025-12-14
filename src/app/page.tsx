'use client'

import { useState } from 'react'
import { MessageSquare, Table, Workflow, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ChatInterface } from '@/components/chat/chat-interface'
import { TableArtifact } from '@/components/table/table-artifact'
import { useChat } from '@/lib/chat-provider'
import { useTable } from '@/lib/table-provider'
import { AIProvider } from '@/lib/ai-provider'
import { ChatProvider } from '@/lib/chat-provider'
import { TableProvider } from '@/lib/table-provider'

type ViewType = 'chat' | 'table' | 'multi-step'

function AppContent() {
  const [currentView, setCurrentView] = useState<ViewType>('chat')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { messages, currentWorkflow } = useChat()
  const { tableState } = useTable()

  const navigationItems = [
    {
      id: 'chat' as ViewType,
      label: 'Chat',
      icon: MessageSquare,
      description: 'AI Assistant',
    },
    {
      id: 'table' as ViewType,
      label: 'Table',
      icon: Table,
      description: 'Data Artifact',
    },
    {
      id: 'multi-step' as ViewType,
      label: 'Workflow',
      icon: Workflow,
      description: 'Tool Progress',
    },
  ]

  const hasData = tableState.data.rows.length > 0
  const hasWorkflow = currentWorkflow?.status === 'running' || currentWorkflow?.status === 'completed'

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Sidebar */}
      <div className={cn(
        "border-r border-gray-200 bg-white transition-all duration-300",
        sidebarOpen ? "w-64" : "w-16"
      )}>
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div>
                <h1 className="text-lg font-bold">Data Enrichment</h1>
                <p className="text-xs text-gray-500">AI-Powered Platform</p>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1 rounded hover:bg-gray-100 transition-colors"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id
            const isDisabled = item.id === 'table' && !hasData && !isActive
            const isDisabledWorkflow = item.id === 'multi-step' && !hasWorkflow && !isActive

            return (
              <button
                key={item.id}
                onClick={() => !isDisabled && !isDisabledWorkflow && setCurrentView(item.id)}
                disabled={isDisabled || isDisabledWorkflow}
                className={cn(
                  "w-full flex items-center space-x-3 p-3 rounded-lg transition-colors text-left",
                  isActive && "bg-blue-600 text-white",
                  !isActive && !isDisabled && !isDisabledWorkflow && "hover:bg-gray-100",
                  (isDisabled || isDisabledWorkflow) && "opacity-50 cursor-not-allowed"
                )}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && (
                  <div className="flex-1">
                    <div className="text-sm font-medium">{item.label}</div>
                    <div className="text-xs opacity-75">{item.description}</div>
                  </div>
                )}
              </button>
            )
          })}
        </nav>

        {/* Status Indicators */}
        {sidebarOpen && (
          <div className="p-4 space-y-2 border-t border-gray-200">
            <div className="text-xs font-medium text-gray-500">Status</div>
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span>Messages:</span>
                <span className="font-mono">{messages.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Data Rows:</span>
                <span className="font-mono">{tableState.data.rows.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Workflow:</span>
                <span className={cn(
                  "font-mono capitalize",
                  currentWorkflow?.status === 'running' && "text-blue-600",
                  currentWorkflow?.status === 'completed' && "text-green-600",
                  !currentWorkflow?.status && "text-gray-500"
                )}>
                  {currentWorkflow?.status || 'idle'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6">
          <div>
            <h2 className="text-xl font-semibold">
              {currentView === 'chat' && 'AI Chat Interface'}
              {currentView === 'table' && 'Data Table Artifact'}
              {currentView === 'multi-step' && 'Multi-Step Tool Workflow'}
            </h2>
            <p className="text-sm text-gray-500">
              {currentView === 'chat' && 'Ask AI to research and structure data'}
              {currentView === 'table' && 'View and edit structured data'}
              {currentView === 'multi-step' && 'Monitor AI agent progress'}
            </p>
          </div>
          
          {/* Quick Actions */}
          <div className="flex items-center space-x-2">
            {currentView === 'chat' && hasData && (
              <button
                onClick={() => setCurrentView('table')}
                className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                View Data Table
              </button>
            )}
            {currentView === 'table' && messages.length > 0 && (
              <button
                onClick={() => setCurrentView('chat')}
                className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
              >
                Back to Chat
              </button>
            )}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden">
          {currentView === 'chat' && (
            <ChatInterface />
          )}
          {currentView === 'table' && (
            <TableArtifact />
          )}
          {currentView === 'multi-step' && currentWorkflow && (
            <div className="h-full p-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Current Workflow</h3>
                {/* This would render the workflow details */}
                <div className="text-sm text-gray-500">
                  Workflow details will be displayed here...
                </div>
              </div>
            </div>
          )}
          {currentView === 'multi-step' && !currentWorkflow && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-gray-500">
                <Workflow className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">No Active Workflow</h3>
                <p className="text-sm">Start a conversation to see workflow progress</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <AIProvider>
      <ChatProvider>
        <TableProvider>
          <AppContent />
        </TableProvider>
      </ChatProvider>
    </AIProvider>
  )
}