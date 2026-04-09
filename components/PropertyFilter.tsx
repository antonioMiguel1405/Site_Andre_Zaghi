"use client"

import { SlidersHorizontal, X } from "lucide-react"
import { properties } from "@/data/properties"

export type Filters = {
  neighborhood: string
  priceMin: number
  priceMax: number
  sqmMin: number
  sqmMax: number
}

export const defaultFilters: Filters = {
  neighborhood: "",
  priceMin: 0,
  priceMax: 0,
  sqmMin: 0,
  sqmMax: 0,
}

const neighborhoods = Array.from(
  new Set(properties.map((p) => p.neighborhood))
).sort()

const selectClass =
  "w-full appearance-none border border-brand-dark/15 bg-white px-3 py-2.5 text-sm text-brand-dark transition-colors duration-200 focus:border-brand-accent focus:outline-none"

const inputClass =
  "w-full border border-brand-dark/15 bg-white px-3 py-2.5 text-sm text-brand-dark transition-colors duration-200 placeholder:text-brand-muted/50 focus:border-brand-accent focus:outline-none"

export function hasActiveFilters(filters: Filters): boolean {
  return (
    filters.neighborhood !== "" ||
    filters.priceMin > 0 ||
    filters.priceMax > 0 ||
    filters.sqmMin > 0 ||
    filters.sqmMax > 0
  )
}

export default function PropertyFilter({
  filters,
  onChange,
  onClear,
}: {
  filters: Filters
  onChange: (filters: Filters) => void
  onClear: () => void
}) {
  function update(partial: Partial<Filters>) {
    onChange({ ...filters, ...partial })
  }

  return (
    <div className="rounded-lg border border-brand-dark/10 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-brand-dark">
          <SlidersHorizontal className="size-4 text-brand-accent" />
          Filtrar imoveis
        </div>
        {hasActiveFilters(filters) && (
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-xs text-brand-muted transition-colors hover:text-brand-accent"
          >
            <X className="size-3" />
            Limpar filtros
          </button>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {/* Neighborhood */}
        <div>
          <label className="mb-1 block text-xs text-brand-muted">Bairro</label>
          <select
            value={filters.neighborhood}
            onChange={(e) => update({ neighborhood: e.target.value })}
            className={selectClass}
          >
            <option value="">Todos</option>
            {neighborhoods.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        {/* Price min */}
        <div>
          <label className="mb-1 block text-xs text-brand-muted">
            Preco minimo
          </label>
          <input
            type="number"
            placeholder="R$ 0"
            value={filters.priceMin || ""}
            onChange={(e) =>
              update({ priceMin: Number(e.target.value) || 0 })
            }
            className={inputClass}
          />
        </div>

        {/* Price max */}
        <div>
          <label className="mb-1 block text-xs text-brand-muted">
            Preco maximo
          </label>
          <input
            type="number"
            placeholder="Sem limite"
            value={filters.priceMax || ""}
            onChange={(e) =>
              update({ priceMax: Number(e.target.value) || 0 })
            }
            className={inputClass}
          />
        </div>

        {/* Sqm min */}
        <div>
          <label className="mb-1 block text-xs text-brand-muted">
            Area minima (m²)
          </label>
          <input
            type="number"
            placeholder="0 m²"
            value={filters.sqmMin || ""}
            onChange={(e) =>
              update({ sqmMin: Number(e.target.value) || 0 })
            }
            className={inputClass}
          />
        </div>

        {/* Sqm max */}
        <div>
          <label className="mb-1 block text-xs text-brand-muted">
            Area maxima (m²)
          </label>
          <input
            type="number"
            placeholder="Sem limite"
            value={filters.sqmMax || ""}
            onChange={(e) =>
              update({ sqmMax: Number(e.target.value) || 0 })
            }
            className={inputClass}
          />
        </div>
      </div>
    </div>
  )
}
