import { useMemo, useState } from "react"
import type { OrderRow, Priority, OrderStatus } from "../../mocs/mockData"

export type SortKey =
    | "number"
    | "pharmacy"
    | "created"
    | "priority"
    | "topic"
    | "category"
    | "technician"
    | "reaction"
    | "solution"
    | "status"

export default function useTableSort(initialRows: OrderRow[]) {
    const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" } | null>(null)

    const sortedRows = useMemo(() => {
        if (!sort) return initialRows

        const priorityWeight: Record<Priority, number> = {
            "Критич.": 4,
            "Высокий": 3,
            "Средний": 2,
            "Низкий": 1,
        }

        const statusWeight: Record<OrderStatus, number> = {
            "Новая": 1,
            "В работе": 2,
            "Готово": 3,
            "Закрыто": 4,
        }

        const parseDateTime = (date: string, time: string) => {
            const [d, m, y] = date.split(".")
            return new Date(`${y}-${m}-${d}T${time || "00:00:00"}`)
        }

        const timeToSeconds = (t?: string) => {
            if (!t) return Number.POSITIVE_INFINITY
            const parts = t.split(":").map(Number)
            if (parts.length === 2) return parts[0] * 60 + parts[1]
            if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2]
            return Number.POSITIVE_INFINITY
        }

        const cmp = (a: any, b: any) => {
            if (a === b) return 0
            if (a === undefined || a === null) return 1
            if (b === undefined || b === null) return -1
            return a > b ? 1 : -1
        }

        const sorted = [...initialRows].sort((a, b) => {
            let res = 0
            switch (sort.key) {
                case "number":
                    res = cmp(a.number, b.number)
                    break
                case "pharmacy":
                    res = cmp(Number(a.pharmacyCode || 0), Number(b.pharmacyCode || 0))
                    break
                case "created":
                    res = cmp(parseDateTime(a.createdDate, a.createdTime).getTime(), parseDateTime(b.createdDate, b.createdTime).getTime())
                    break
                case "priority":
                    res = cmp(priorityWeight[a.priority], priorityWeight[b.priority])
                    break
                case "topic":
                    res = cmp(a.topic, b.topic)
                    break
                case "category":
                    res = cmp(a.category, b.category)
                    break
                case "technician":
                    res = cmp(a.technician, b.technician)
                    break
                case "reaction":
                    res = cmp(timeToSeconds(a.reactionTime), timeToSeconds(b.reactionTime))
                    break
                case "solution":
                    res = cmp(timeToSeconds(a.solutionTime), timeToSeconds(b.solutionTime))
                    break
                case "status":
                    res = cmp(statusWeight[a.status], statusWeight[b.status])
                    break
                default:
                    res = 0
            }

            return sort.dir === "asc" ? res : -res
        })

        return sorted
    }, [sort, initialRows])

    const handleSort = (key: SortKey) => {
        setSort((prev) => {
            if (!prev || prev.key !== key) return { key, dir: "asc" }
            return { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        })
    }

    return { sortedRows, sort, handleSort }
}
