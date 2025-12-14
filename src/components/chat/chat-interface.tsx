'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useChat } from '@/lib/chat-provider'
import { MessageBubble } from './message-bubble'
import { ToolWorkflowPanel } from '../multi-step/tool-workflow-panel'

export function ChatInterface() {
  const [input, setInput] = useState('')
  const { messages, isLoading, sendMessage, clearMessages, currentWorkflow } = useChat()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const message = input.trim()
    setInput('')
    
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }

    await sendMessage(message)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)
    
    // Auto-resize textarea
    const textarea = e.target
    textarea.style.height = 'auto'
    textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">AI Data Enrichment Assistant</h2>
            <p className="text-sm text-gray-500">
              Ask me to research and structure data for you
            </p>
          </div>
          <button
            onClick={clearMessages}
            className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Clear Chat
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-hidden flex">
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto space-y-4 p-4">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 mt-8">
                <div className="max-w-md mx-auto">
                  <h3 className="text-lg font-medium mb-2">Welcome to AI Data Enrichment</h3>
                  <p className="text-sm mb-4">
                    I can help you research topics and structure the data into tables. 
                    Try asking me to research something!
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="bg-gray-100 p-2 rounded">
                      "Research the top 10 AI companies and their valuations"
                    </div>
                    <div className="bg-gray-100 p-2 rounded">
                      "Find information about renewable energy adoption by country"
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            
            {isLoading && (
              <div className="flex items-center space-x-2 text-gray-500 p-4">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm">AI is thinking...</span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
            <form onSubmit={handleSubmit} className="flex space-x-2">
              <div className="flex-1 relative">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me to research a topic and create a data table..."
                  className={cn(
                    "w-full px-3 py-2 border border-gray-300 rounded-lg resize-none",
                    "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                    "disabled:opacity-50 disabled:cursor-not-allowed"
                  )}
                  style={{ minHeight: '40px', maxHeight: '120px' }}
                  disabled={isLoading}
                />
              </div>
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className={cn(
                  "px-4 py-2 bg-blue-600 text-white rounded-lg",
                  "hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  "transition-colors"
                )}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Tool Workflow Panel */}
        {currentWorkflow && (
          <div className="w-80 border-l border-gray-200">
            <ToolWorkflowPanel workflow={currentWorkflow} />
          </div>
        )}
      </div>
    </div>
  )
}