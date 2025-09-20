"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, Calendar, DollarSign } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseListProps {
  expenses: Expense[]
  onDeleteExpense: (id: string) => void
}

const categoryColors: Record<string, string> = {
  "Food & Dining": "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300",
  Transportation: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",
  Shopping: "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300",
  Entertainment: "bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-300",
  "Bills & Utilities": "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300",
  Healthcare: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300",
  Education: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300",
  Travel: "bg-teal-100 text-teal-800 dark:bg-teal-900/20 dark:text-teal-300",
  Other: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300",
}

export function ExpenseList({ expenses, onDeleteExpense }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <Card className="p-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted">
            <DollarSign className="w-8 h-8 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">No expenses yet</h3>
            <p className="text-muted-foreground">Start tracking your expenses by adding your first entry.</p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Recent Expenses</h2>
        <Badge variant="secondary">{expenses.length} entries</Badge>
      </div>

      <div className="space-y-3">
        {expenses.map((expense) => (
          <Card key={expense.id} className="p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <Badge className={categoryColors[expense.category] || categoryColors.Other}>{expense.category}</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {new Date(expense.date).toLocaleDateString()}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-primary">${expense.amount.toFixed(2)}</p>
                    {expense.description && (
                      <p className="text-sm text-muted-foreground mt-1 text-pretty">{expense.description}</p>
                    )}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteExpense(expense.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
