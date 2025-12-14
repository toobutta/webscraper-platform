'use client'

import { ReactNode } from 'react'
import { AIProvider } from '@/lib/ai-provider'
import { ChatProvider } from '@/lib/chat-provider'
import { TableProvider } from '@/lib/table-provider'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AIProvider>
      <ChatProvider>
        <TableProvider>
          {children}
        </TableProvider>
      </ChatProvider>
    </AIProvider>
  )
}