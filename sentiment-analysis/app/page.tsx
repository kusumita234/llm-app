"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Loader2 } from "lucide-react"

export default function SentimentAnalysisPage() {
  const [text, setText] = useState("")
  const [sentiment, setSentiment] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000"

  const analyzeSentiment = async () => {
    if (!text.trim()) {
      setError("Please enter some text to analyze")
      return
    }

    setIsLoading(true)
    setError(null)
    setSentiment(null)

    try {
      const response = await fetch(`${apiBaseUrl}/sentiment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      })

      if (!response.ok) {
        throw new Error("Failed to analyze sentiment")
      }

      const data = await response.json()
      setSentiment(data.sentiment)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800"
      case "negative":
        return "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800"
      case "neutral":
        return "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800"
      default:
        return ""
    }
  }

  const getSentimentEmoji = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "😊"
      case "negative":
        return "😞"
      case "neutral":
        return "😐"
      default:
        return ""
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container max-w-3xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white mb-6 shadow-lg">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">Sentiment Analysis</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 text-pretty">
            Analyze the emotional tone of any text using AI-powered sentiment detection
          </p>
        </div>

        {/* Main Card */}
        <Card className="p-8 shadow-xl border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
          <div className="space-y-6">
            {/* Text Input */}
            <div className="space-y-2">
              <label htmlFor="text-input" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Enter your text
              </label>
              <Textarea
                id="text-input"
                placeholder="Type or paste your text here... (e.g., &quot;I love this product!&quot;)"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-[160px] text-base resize-none bg-white dark:bg-slate-950"
                disabled={isLoading}
              />
            </div>

            {/* Analyze Button */}
            <Button
              onClick={analyzeSentiment}
              disabled={isLoading || !text.trim()}
              className="w-full h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Analyze Sentiment
                </>
              )}
            </Button>

            {/* Error Display */}
            {error && (
              <div className="p-4 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800">
                <p className="text-sm text-rose-600 dark:text-rose-400 text-center">{error}</p>
              </div>
            )}

            {/* Sentiment Result */}
            {sentiment && (
              <div
                className={`p-6 rounded-xl border-2 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 ${getSentimentColor(
                  sentiment,
                )}`}
              >
                <div className="flex items-center justify-center gap-3">
                  <span className="text-4xl">{getSentimentEmoji(sentiment)}</span>
                  <div>
                    <p className="text-sm font-medium opacity-80">Sentiment Detected</p>
                    <p className="text-2xl font-bold capitalize">{sentiment}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Info Section */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-500">Powered by FastAPI sentiment analysis engine</p>
        </div>
      </div>
    </div>
  )
}
