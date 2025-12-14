'use client'

import { useState } from 'react'
import { Copy, Check, User, Bot, Clock } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { cn } from '@/lib/utils'
import { Message } from '@/types'
import { formatRelativeTime } from '@/lib/utils'
import { ToolCallDisplay } from './tool-call-display'

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false)
  
  const isUser = message.role === 'user'
  const isSystem = message.role === 'system'

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  if (isSystem) {
    return (
      <div className="flex items-center justify-center my-4">
        <div className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className={cn(
      "flex space-x-3 group",
      isUser ? "justify-end" : "justify-start"
    )}>
      {/* Avatar */}
      <div className={cn(
        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
        isUser 
          ? "bg-blue-600 text-white" 
          : "bg-gray-100 text-gray-700"
      )}>
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      {/* Message Content */}
      <div className={cn(
        "flex-1 max-w-[80%]",
        isUser ? "flex flex-col items-end" : "flex flex-col items-start"
      )}>
        <div className={cn(
          "relative rounded-2xl px-4 py-3 break-words",
          isUser 
            ? "bg-blue-600 text-white ml-4" 
            : "bg-gray-100 text-gray-900 mr-4"
        )}>
          {/* Content */}
          <div className="prose prose-sm max-w-none">
            <ReactMarkdown
              components={{
                code({ className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '')
                  return match ? (
                    <SyntaxHighlighter
                      style={vscDarkPlus}
                      language={match[1]}
                      PreTag="div"
                      className="rounded-md"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={cn(
                      "bg-gray-200 px-1.5 py-0.5 rounded text-sm font-mono",
                      isUser ? "bg-blue-500/20" : "bg-gray-200"
                    )} {...props}>
                      {children}
                    </code>
                  )
                },
                p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                ul: ({ children }) => <ul className="list-disc list-inside mb-2">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal list-inside mb-2">{children}</ol>,
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-blue-300 pl-4 italic">
                    {children}
                  </blockquote>
                ),
                table: ({ children }) => (
                  <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-200 rounded">
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="border border-gray-200 px-3 py-2 bg-gray-50 text-left font-medium">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border border-gray-200 px-3 py-2">
                    {children}
                  </td>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className={cn(
              "absolute top-2 right-2 opacity-0 group-hover:opacity-100",
              "p-1 rounded transition-opacity",
              isUser 
                ? "hover:bg-blue-500/20" 
                : "hover:bg-white/80"
            )}
            title="Copy message"
          >
            {copied ? (
              <Check className="h-3 w-3" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </button>
        </div>

        {/* Tool Calls */}
        {message.toolCalls && message.toolCalls.length > 0 && (
          <div className="mt-2 space-y-2">
            {message.toolCalls.map((toolCall) => (
              <ToolCallDisplay key={toolCall.id} toolCall={toolCall} />
            ))}
          </div>
        )}

        {/* Tool Results */}
        {message.toolResults && message.toolResults.length > 0 && (
          <div className="mt-2 space-y-2">
            {message.toolResults.map((toolResult) => (
              <div
                key={toolResult.toolCallId}
                className={cn(
                  "text-xs rounded-lg p-2 max-w-sm",
                  toolResult.error
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                )}
              >
                {toolResult.error ? (
                  <span>Error: {toolResult.error}</span>
                ) : (
                  <span className="line-clamp-2">
                    {typeof toolResult.result === 'string' 
                      ? toolResult.result 
                      : JSON.stringify(toolResult.result).slice(0, 100) + '...'}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <div className={cn(
          "flex items-center space-x-1 mt-1 text-xs text-gray-500",
          isUser ? "flex-row-reverse" : "flex-row"
        )}>
          <Clock className="h-3 w-3" />
          <span>{formatRelativeTime(message.timestamp)}</span>
        </div>
      </div>
    </div>
  )
}