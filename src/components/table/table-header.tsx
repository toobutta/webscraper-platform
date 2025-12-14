'use client'

import { ChevronDown, ChevronUp, MoreVertical, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TableColumn } from '@/types'

interface TableHeaderProps {
  column: TableColumn
  sortConfig: {
    key: string
    direction: 'asc' | 'desc'
  } | null
  onSort: (key: string) => void
  onAddColumn: () => void
  onRemoveColumn: () => void
  showMenu: boolean
  onShowMenu: () => void
  onHideMenu: () => void
}

export function TableHeader({
  column,
  sortConfig,
  onSort,
  onAddColumn,
  onRemoveColumn,
  showMenu,
  onShowMenu,
  onHideMenu,
}: TableHeaderProps) {
  const isSorted = sortConfig?.key === column.key
  const sortDirection = sortConfig?.direction

  return (
    <div className="p-3 bg-muted/30 border-b border-border relative group">
      <div className="flex items-center justify-between">
        <button
          onClick={() => onSort(column.key)}
          className="flex items-center space-x-1 text-left hover:text-primary transition-colors flex-1"
        >
          <span className="text-sm font-medium truncate">{column.label}</span>
          <div className="flex flex-col">
            {isSorted && sortDirection === 'asc' ? (
              <ChevronUp className="h-3 w-3 text-primary" />
            ) : (
              <ChevronUp className="h-3 w-3 opacity-50" />
            )}
            {isSorted && sortDirection === 'desc' ? (
              <ChevronDown className="h-3 w-3 text-primary -mt-1" />
            ) : (
              <ChevronDown className="h-3 w-3 opacity-50 -mt-1" />
            )}
          </div>
        </button>
        
        <button
          onClick={onShowMenu}
          className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-muted transition-all"
        >
          <MoreVertical className="h-3 w-3" />
        </button>
      </div>

      {/* Column Type Badge */}
      <div className="absolute top-1 right-1">
        <span className="text-xs bg-primary/10 text-primary px-1 rounded">
          {column.type}
        </span>
      </div>

      {/* Dropdown Menu */}
      {showMenu && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={onHideMenu}
          />
          <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded-md shadow-lg z-20 min-w-40">
            <button
              onClick={() => {
                onRemoveColumn()
                onHideMenu()
              }}
              className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-destructive/10 transition-colors"
            >
              <Trash2 className="h-3 w-3" />
              <span>Delete Column</span>
            </button>
          </div>
        </>
      )}
    </div>
  )
}