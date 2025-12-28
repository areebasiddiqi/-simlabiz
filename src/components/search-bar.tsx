"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SearchBarProps extends React.HTMLAttributes<HTMLFormElement> {
    initialValue?: string
}

export function SearchBar({ className, initialValue = "", ...props }: SearchBarProps) {
    const [query, setQuery] = React.useState(initialValue)
    const router = useRouter()

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (query.trim()) {
            // Basic domain validation/cleanup could go here
            const domain = query.replace(/^(https?:\/\/)?(www\.)?/, "").split("/")[0]
            router.push(`/audit/${domain}`)
        }
    }

    return (
        <form
            onSubmit={handleSearch}
            className={cn("relative flex w-full max-w-2xl items-center", className)}
            {...props}
        >
            <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Analyze any website (e.g., google.com)"
                    className="h-14 w-full rounded-full border-2 border-primary/20 bg-background/50 pl-12 pr-32 text-lg shadow-lg backdrop-blur-sm transition-all focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <Button
                    type="submit"
                    size="lg"
                    className="absolute right-2 top-2 h-10 rounded-full px-6 font-semibold transition-all hover:scale-105 active:scale-95"
                >
                    Analyze
                </Button>
            </div>
        </form>
    )
}
