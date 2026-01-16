"use client"

import { useEffect } from "react"
import { PromptBuilder } from "@/components/prompt-builder"
import { ApiKeyForm } from "@/components/api-key-form"
import { ThemeProvider } from "@/components/theme-provider"

export default function Home() {
  // Force re-render when localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      console.log("🔄 Storage changed, forcing re-render...")
      window.location.reload()
    }

    window.addEventListener("storage", handleStorageChange)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
    }
  }, [])

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4 py-8">
          <header className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-2">
              Nümtema <span className="text-emerald-600 dark:text-emerald-400">Prompt Builder</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Un framework de raisonnement sophistiqué pour créer des prompts IA puissants avec une pensée structurée
            </p>
          </header>

          <div className="grid gap-8">
            <ApiKeyForm />
            <PromptBuilder />
          </div>
        </div>
      </main>
    </ThemeProvider>
  )
}
