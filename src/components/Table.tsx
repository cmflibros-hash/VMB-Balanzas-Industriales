import React from 'react'

export interface Column {
  key: string
  label: string
  width?: string
}

interface TableProps {
  columns: Column[]
  data: Record<string, any>[]
  striped?: boolean
  onRowClick?: (row: Record<string, any>, index: number) => void
  rowClassName?: (row: Record<string, any>, index: number) => string
}

export const Table: React.FC<TableProps> = ({
  columns,
  data,
  striped = true,
  onRowClick,
  rowClassName
}) => {
  return (
    <div className="overflow-x-auto border border-vmb-border rounded-lg">
      <table className="w-full">
        <thead className="bg-vmb-gray-100 border-b border-vmb-border">
          <tr>
            {columns.map(col => (
              <th
                key={col.key}
                style={{ width: col.width }}
                className="px-4 py-3 text-left text-sm font-semibold text-vmb-text"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              onClick={onRowClick ? () => onRowClick(row, idx) : undefined}
              className={`
                border-b border-vmb-border transition-colors
                ${striped && idx % 2 === 1 ? 'bg-vmb-gray-50' : 'bg-white'}
                ${onRowClick ? 'cursor-pointer hover:bg-vmb-accent-light' : ''}
                ${rowClassName ? rowClassName(row, idx) : ''}
              `}
            >
              {columns.map(col => (
                <td key={col.key} className="px-4 py-3 text-sm text-vmb-text">
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <div className="py-8 text-center text-vmb-gray-500">
          No hay datos para mostrar
        </div>
      )}
    </div>
  )
}
