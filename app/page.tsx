"use client"

import { useState, useEffect } from "react"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { ExpenseSummary } from "@/components/expense-summary"
import { ExpenseFilters } from "@/components/expense-filters"
import { Card } from "@/components/ui/card"
import { Wallet, TrendingUp, Calendar, PieChart } from "lucide-react"

export interface Expense {
  id: string
  amount: number
  category: string
  date: string
  description: string
  createdAt: string
}

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedPeriod, setSelectedPeriod] = useState<string>("all")

  // Load expenses from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses")
    if (savedExpenses) {
      const parsed = JSON.parse(savedExpenses)
      setExpenses(parsed)
      setFilteredExpenses(parsed)
    }
  }, [])

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  // Filter expenses based on category and period
  useEffect(() => {
    let filtered = expenses

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((expense) => expense.category === selectedCategory)
    }

    // Filter by period
    if (selectedPeriod !== "all") {
      const now = new Date()
      const filterDate = new Date()

      switch (selectedPeriod) {
        case "today":
          filterDate.setHours(0, 0, 0, 0)
          filtered = filtered.filter((expense) => new Date(expense.date) >= filterDate)
          break
        case "week":
          filterDate.setDate(now.getDate() - 7)
          filtered = filtered.filter((expense) => new Date(expense.date) >= filterDate)
          break
        case "month":
          filterDate.setMonth(now.getMonth() - 1)
          filtered = filtered.filter((expense) => new Date(expense.date) >= filterDate)
          break
      }
    }

    setFilteredExpenses(filtered)
  }, [expenses, selectedCategory, selectedPeriod])

  const addExpense = (expenseData: Omit<Expense, "id" | "createdAt">) => {
    const newExpense: Expense = {
      ...expenseData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setExpenses((prev) => [newExpense, ...prev])
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-balance">ExpenseTracker</h1>
              <p className="text-sm text-muted-foreground">Track your daily expenses with ease</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Form and Summary */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10 text-accent">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Total</p>
                    <p className="text-lg font-semibold">${totalAmount.toFixed(2)}</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-success/10 text-success">
                    <PieChart className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Entries</p>
                    <p className="text-lg font-semibold">{filteredExpenses.length}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Add Expense Form */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" />
                Add New Expense
              </h2>
              <ExpenseForm onAddExpense={addExpense} />
            </Card>

            {/* Summary */}
            <ExpenseSummary expenses={filteredExpenses} />
          </div>

          {/* Right Column - Filters and List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <ExpenseFilters
              selectedCategory={selectedCategory}
              selectedPeriod={selectedPeriod}
              onCategoryChange={setSelectedCategory}
              onPeriodChange={setSelectedPeriod}
              expenses={expenses}
            />

            {/* Expense List */}
            <ExpenseList expenses={filteredExpenses} onDeleteExpense={deleteExpense} />
          </div>
        </div>
      </main>
    </div>
  )
}
