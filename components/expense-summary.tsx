"use client"

import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { PieChart, TrendingUp, Target } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseSummaryProps {
  expenses: Expense[]
}

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  // Calculate category breakdown
  const categoryTotals = expenses.reduce(
    (acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const sortedCategories = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5) // Top 5 categories

  const averageExpense = expenses.length > 0 ? totalAmount / expenses.length : 0

  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <PieChart className="w-5 h-5 text-accent" />
        Summary
      </h2>

      <div className="space-y-6">
        {/* Total and Average */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 rounded-lg bg-accent/5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10 text-accent mx-auto mb-2">
              <TrendingUp className="w-4 h-4" />
            </div>
            <p className="text-sm text-muted-foreground">Total Spent</p>
            <p className="text-xl font-bold text-accent">${totalAmount.toFixed(2)}</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-success/5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-success/10 text-success mx-auto mb-2">
              <Target className="w-4 h-4" />
            </div>
            <p className="text-sm text-muted-foreground">Average</p>
            <p className="text-xl font-bold text-success">${averageExpense.toFixed(2)}</p>
          </div>
        </div>

        {/* Category Breakdown */}
        {sortedCategories.length > 0 && (
          <div>
            <h3 className="text-sm font-medium mb-3">Top Categories</h3>
            <div className="space-y-3">
              {sortedCategories.map(([category, amount]) => {
                const percentage = totalAmount > 0 ? (amount / totalAmount) * 100 : 0
                return (
                  <div key={category}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">{category}</span>
                      <span className="font-medium">${amount.toFixed(2)}</span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
