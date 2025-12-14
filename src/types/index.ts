// Chat and Message Types
export interface Message {
  id: string
  role: 'system' | 'user' | 'assistant'
  content: string
  timestamp: Date
  toolCalls?: ToolCall[]
  toolResults?: ToolResult[]
}

export interface ToolCall {
  id: string
  name: string
  arguments: Record<string, any>
}

export interface ToolResult {
  toolCallId: string
  result: any
  error?: string
}

// Multi-step Tool Types
export interface ToolStep {
  id: string
  name: string
  status: 'pending' | 'active' | 'completed' | 'failed'
  result?: any
  error?: string
  startTime?: Date
  endTime?: Date
}

export interface ToolWorkflow {
  id: string
  steps: ToolStep[]
  currentStep: number
  status: 'idle' | 'running' | 'completed' | 'failed'
}

// Schema and Data Types
export interface JSONSchema {
  type: string
  properties?: Record<string, any>
  required?: string[]
  items?: any
}

export interface DataEnrichmentRequest {
  topic: string
  extractionSchema: JSONSchema
  searchQueries?: string[]
}

export interface EnrichedDataRow {
  [key: string]: any
}

// Table Artifact Types
export interface TableColumn {
  key: string
  label: string
  type: 'string' | 'number' | 'boolean' | 'date' | 'url' | 'email'
  editable: boolean
  width?: number
}

export interface TableData {
  columns: TableColumn[]
  rows: EnrichedDataRow[]
}

export interface TableState {
  data: TableData
  selectedCell: { row: number; column: string } | null
  isEditing: boolean
  sortConfig: {
    key: string
    direction: 'asc' | 'desc'
  } | null
  filterQuery: string
}

// Web Search Types
export interface WebSearchResult {
  title: string
  url: string
  content: string
  snippet: string
  relevanceScore?: number
}

export interface SearchRequest {
  query: string
  numResults?: number
  includeRawContent?: boolean
}

// AI Agent Types
export interface AgentConfig {
  name: string
  model: string
  temperature?: number
  maxTokens?: number
  tools: AgentTool[]
}

export interface AgentTool {
  name: string
  description: string
  parameters: Record<string, any>
  execute: (args: any) => Promise<any>
}

// UI State Types
export interface UIState {
  isLoading: boolean
  error: string | null
  theme: 'light' | 'dark'
  sidebarCollapsed: boolean
  currentView: 'chat' | 'table' | 'multi-step'
}

// Backend API Types
export interface APIResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface ChatAPIRequest {
  messages: Message[]
  agentConfig?: Partial<AgentConfig>
}

export interface ChatAPIResponse {
  message: Message
  toolSteps?: ToolWorkflow
  enrichedData?: TableData
}

export interface SchemaInferenceRequest {
  naturalLanguageQuery: string
  sampleData?: any[]
  context?: string
}

export interface SchemaInferenceResponse {
  schema: JSONSchema
  confidence: number
  suggestions: string[]
}

// Export/Import Types
export interface ExportOptions {
  format: 'csv' | 'json' | 'xlsx'
  includeHeaders: boolean
  delimiter?: string
  fileName?: string
}

export interface GoogleSheetsExport {
  spreadsheetId: string
  sheetName: string
  range: string
  values: any[][]
}