'use client'

import { useState, useRef, useEffect } from 'react'
import { Check, X, Edit3 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TableColumn } from '@/types'

interface TableCellProps {
  value: any
  column: TableColumn
  rowIndex: number
  isSelected: boolean
  onChange: (value: any) => void
}

export function TableCell({ value, column, rowIndex, isSelected, onChange }: TableCellProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(String(value || ''))
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  useEffect(() => {
    setEditValue(String(value || ''))
  }, [value])

  const handleEdit = () => {
    if (column.editable) {
      setIsEditing(true)
      setEditValue(String(value || ''))
    }
  }

  const handleSave = () => {
    onChange(editValue)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditValue(String(value || ''))
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  const renderCellContent = () => {
    if (isEditing) {
      return (
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          className="w-full px-2 py-1 text-sm border border-primary rounded focus:outline-none focus:ring-1 focus:ring-primary bg-background"
        />
      )
    }

    // Format different types of data
    let displayValue = value
    
    if (column.type === 'date' && value) {
      try {
        displayValue = new Date(value).toLocaleDateString()
      } catch {
        displayValue = String(value)
      }
    } else if (column.type === 'boolean') {
      displayValue = value ? '✓' : '✗'
    } else if (column.type === 'number') {
      const numValue = Number(value)
      if (!isNaN(numValue)) {
        displayValue = numValue.toLocaleString()
      }
    } else if (column.type === 'email' && value) {
      return (
        <a 
          href={`mailto:${value}`}
          className="text-primary hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          {String(value)}
        </a>
      )
    } else if (column.type === 'url' && value) {
      try {
        const url = new URL(value)
        return (
          <a 
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline truncate block"
            onClick={(e) => e.stopPropagation()}
          >
            {url.hostname}
          </a>
        )
      } catch {
        displayValue = String(value)
      }
    }

    return String(displayValue || '')
  }

  return (
    <div 
      className={cn(
        "relative h-10 flex items-center px-3 cursor-pointer group",
        "border-transparent hover:border-primary/20 transition-colors",
        isSelected && "border-primary/50 bg-primary/5",
        column.editable && "hover:bg-muted/50"
      )}
      onClick={handleEdit}
    >
      {/* Edit Icon */}
      {column.editable && !isEditing && (
        <div className="absolute right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Edit3 className="h-3 w-3 text-muted-foreground" />
        </div>
      )}

      {/* Cell Content */}
      <div className={cn(
        "flex-1 text-sm truncate",
        !value && "text-muted-foreground italic"
      )}>
        {renderCellContent()}
      </div>

      {/* Edit Controls */}
      {isEditing && (
        <div className="absolute right-2 flex items-center space-x-1 bg-background border border-border rounded shadow-sm">
          <button
            onClick={handleSave}
            className="p-1 hover:bg-green-500 hover:text-white rounded transition-colors"
            title="Save"
          >
            <Check className="h-3 w-3" />
          </button>
          <button
            onClick={handleCancel}
            className="p-1 hover:bg-red-500 hover:text-white rounded transition-colors"
            title="Cancel"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  )
}