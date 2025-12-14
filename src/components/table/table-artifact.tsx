'use client'

import { useState, useRef, useEffect } from 'react'
import { 
  ChevronDown, 
  ChevronUp, 
  Search, 
  Plus, 
  Download, 
  Edit3, 
  Trash2,
  Filter,
  MoreHorizontal
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTable } from '@/lib/table-provider'
import { TableData, EnrichedDataRow } from '@/types'
import { TableCell } from './table-cell'
import { TableHeader } from './table-header'
import { ExportDialog } from './export-dialog'

export function TableArtifact() {
  const { 
    tableState, 
    updateCell, 
    addRow, 
    removeRow, 
    addColumn, 
    sortData, 
    filterData 
  } = useTable()
  const { data, selectedCell, sortConfig, filterQuery } = tableState

  const [showAddColumn, setShowAddColumn] = useState(false)
  const [newColumnName, setNewColumnName] = useState('')
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showColumnMenu, setShowColumnMenu] = useState<string | null>(null)

  const handleCellChange = (rowIndex: number, columnKey: string, value: any) => {
    updateCell(rowIndex, columnKey, value)
  }

  const handleSort = (columnKey: string) => {
    const direction = sortConfig?.key === columnKey && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    sortData(columnKey, direction)
  }

  const handleAddColumn = () => {
    if (newColumnName.trim()) {
      addColumn(newColumnName.trim().toLowerCase().replace(/\s+/g, '_'), newColumnName.trim())
      setNewColumnName('')
      setShowAddColumn(false)
    }
  }

  const handleFilter = (query: string) => {
    filterData(query)
  }

  const handleExport = (format: 'csv' | 'json', options: any) => {
    // This will be handled by the export dialog
    console.log('Export requested:', format, options)
  }

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Data Table</h2>
            <p className="text-sm text-muted-foreground">
              {data.rows.length} rows • {data.columns.length} columns
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => addRow()}
              className="flex items-center space-x-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span className="text-sm">Add Row</span>
            </button>
            <button
              onClick={() => setShowExportDialog(true)}
              className="flex items-center space-x-1 px-3 py-1.5 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span className="text-sm">Export</span>
            </button>
          </div>
        </div>

        {/* Search/Filter */}
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Filter rows..."
            value={filterQuery}
            onChange={(e) => handleFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="flex-1 overflow-auto">
        <div className="min-w-full">
          {/* Header Row */}
          <div className="sticky top-0 bg-background border-b border-border">
            <div className="flex">
              {data.columns.map((column) => (
                <div 
                  key={column.key}
                  className="relative group border-r border-border last:border-r-0"
                  style={{ minWidth: column.width || 150, flex: column.width ? 'none' : 1 }}
                >
                  <TableHeader
                    column={column}
                    sortConfig={sortConfig}
                    onSort={handleSort}
                    onAddColumn={() => setShowAddColumn(true)}
                    onRemoveColumn={() => {/* TODO: Implement */}}
                    showMenu={showColumnMenu === column.key}
                    onShowMenu={() => setShowColumnMenu(showColumnMenu === column.key ? null : column.key)}
                    onHideMenu={() => setShowColumnMenu(null)}
                  />
                </div>
              ))}
              
              {/* Add Column Button */}
              <div className="w-12 border-r border-border flex items-center justify-center">
                <button
                  onClick={() => setShowAddColumn(true)}
                  className="p-1 rounded hover:bg-muted transition-colors"
                  title="Add column"
                >
                  <Plus className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>

          {/* Data Rows */}
          <div className="relative">
            {data.rows.length === 0 ? (
              <div className="flex items-center justify-center h-64 text-muted-foreground">
                <div className="text-center">
                  <div className="text-lg mb-2">No data available</div>
                  <div className="text-sm">Add rows to start building your table</div>
                </div>
              </div>
            ) : (
              data.rows.map((row, rowIndex) => (
                <div key={rowIndex} className="flex border-b border-border hover:bg-muted/30 transition-colors">
                  {data.columns.map((column) => (
                    <div
                      key={column.key}
                      className="border-r border-border last:border-r-0"
                      style={{ minWidth: column.width || 150, flex: column.width ? 'none' : 1 }}
                    >
                      <TableCell
                        value={row[column.key]}
                        column={column}
                        rowIndex={rowIndex}
                        isSelected={selectedCell?.row === rowIndex && selectedCell?.column === column.key}
                        onChange={(value) => handleCellChange(rowIndex, column.key, value)}
                      />
                    </div>
                  ))}
                  
                  {/* Row Actions */}
                  <div className="w-12 border-r border-border flex items-center justify-center">
                    <button
                      onClick={() => removeRow(rowIndex)}
                      className="p-1 rounded hover:bg-destructive hover:text-destructive-foreground transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete row"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Add Column Modal */}
      {showAddColumn && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold mb-4">Add New Column</h3>
            <input
              type="text"
              placeholder="Column name"
              value={newColumnName}
              onChange={(e) => setNewColumnName(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent mb-4"
              autoFocus
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => {
                  setShowAddColumn(false)
                  setNewColumnName('')
                }}
                className="px-4 py-2 text-sm bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddColumn}
                disabled={!newColumnName.trim()}
                className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Add Column
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Dialog */}
      <ExportDialog
        isOpen={showExportDialog}
        onClose={() => setShowExportDialog(false)}
        onExport={handleExport}
      />
    </div>
  )
}