'use client'

import { useState } from 'react'
import { Download, FileText, Table } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ExportDialogProps {
  isOpen: boolean
  onClose: () => void
  onExport: (format: 'csv' | 'json', options: ExportOptions) => void
}

interface ExportOptions {
  includeHeaders: boolean
  fileName?: string
  delimiter?: string
}

export function ExportDialog({ isOpen, onClose, onExport }: ExportDialogProps) {
  const [format, setFormat] = useState<'csv' | 'json'>('csv')
  const [includeHeaders, setIncludeHeaders] = useState(true)
  const [fileName, setFileName] = useState('data-export')
  const [delimiter, setDelimiter] = useState(',')

  if (!isOpen) return null

  const handleExport = () => {
    onExport(format, {
      includeHeaders,
      fileName,
      delimiter: format === 'csv' ? delimiter : undefined,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-lg p-6 w-96">
        <div className="flex items-center space-x-2 mb-4">
          <Download className="h-5 w-5" />
          <h3 className="text-lg font-semibold">Export Data</h3>
        </div>

        <div className="space-y-4">
          {/* Format Selection */}
          <div>
            <label className="text-sm font-medium mb-2 block">Format</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setFormat('csv')}
                className={cn(
                  "flex items-center space-x-2 p-3 rounded border transition-colors",
                  format === 'csv' 
                    ? "border-primary bg-primary/10 text-primary" 
                    : "border-border hover:border-primary/50"
                )}
              >
                <Table className="h-4 w-4" />
                <div className="text-left">
                  <div className="text-sm font-medium">CSV</div>
                  <div className="text-xs text-muted-foreground">Spreadsheet format</div>
                </div>
              </button>
              <button
                onClick={() => setFormat('json')}
                className={cn(
                  "flex items-center space-x-2 p-3 rounded border transition-colors",
                  format === 'json' 
                    ? "border-primary bg-primary/10 text-primary" 
                    : "border-border hover:border-primary/50"
                )}
              >
                <FileText className="h-4 w-4" />
                <div className="text-left">
                  <div className="text-sm font-medium">JSON</div>
                  <div className="text-xs text-muted-foreground">Structured data</div>
                </div>
              </button>
            </div>
          </div>

          {/* File Name */}
          <div>
            <label className="text-sm font-medium mb-2 block">File Name</label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="data-export"
            />
          </div>

          {/* Options */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={includeHeaders}
                onChange={(e) => setIncludeHeaders(e.target.checked)}
                className="rounded border-border"
              />
              <span className="text-sm">Include column headers</span>
            </label>

            {format === 'csv' && (
              <div>
                <label className="text-sm font-medium mb-2 block">Delimiter</label>
                <select
                  value={delimiter}
                  onChange={(e) => setDelimiter(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value=",">Comma (,)</option>
                  <option value=";">Semicolon (;)</option>
                  <option value="\t">Tab</option>
                  <option value="|">Pipe (|)</option>
                </select>
              </div>
            )}
          </div>

          {/* Preview */}
          <div>
            <label className="text-sm font-medium mb-2 block">Preview</label>
            <div className="bg-muted/50 rounded p-3 text-xs font-mono">
              {fileName}.{format}
              {format === 'csv' && ` (delimiter: "${delimiter}")`}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-2 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>
    </div>
  )
}