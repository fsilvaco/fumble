"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { nflRules } from "@/data/nfl-rules";
import { Goal, ChevronDown, ChevronUp } from "lucide-react";

export default function Home() {
  const [expandedRules, setExpandedRules] = useState<{ [key: string]: boolean }>({});

  const toggleRule = (categoryId: string, ruleIndex: number) => {
    const key = `${categoryId}-${ruleIndex}`;
    setExpandedRules(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-background/90 backdrop-blur-sm">
      {/* Header com blur effect */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 max-w-screen-xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Goal className="h-6 w-6 text-primary" />
            <h1 className="text-lg font-semibold">NFL Rules Guide</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto max-w-screen-xl px-4 py-8">
        {/* Hero Section com blur */}
        <div className="mb-12 text-center">
          <div className="relative">
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 blur-3xl" />
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-6xl">
              Regras da <span className="text-primary">NFL</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Guia completo das regras do futebol americano organizado por categorias.
              Fácil de navegar e entender, perfeito para iniciantes e experts.
            </p>
          </div>
        </div>

        {/* Rules Tabs */}
        <Tabs defaultValue={nflRules[0].id} className="w-full">
          <div className="mb-8">
            <TabsList className="grid w-full grid-cols-2 gap-2 lg:grid-cols-6 h-auto p-2 bg-background/50 backdrop-blur-sm border">
              {nflRules.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex flex-col items-center gap-1 p-3 text-xs data-[state=active]:bg-background/80 data-[state=active]:backdrop-blur-sm"
                >
                  <div className={`h-2 w-8 rounded-full ${category.color}`} />
                  <span className="text-center leading-tight">{category.name}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {nflRules.map((category) => (
            <TabsContent key={category.id} value={category.id} className="space-y-6">
              {/* Category Header */}
              <div className="relative overflow-hidden rounded-lg border bg-background/50 backdrop-blur-sm p-6">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
                <div className="relative flex items-center gap-3">
                  <div className={`h-4 w-4 rounded-full ${category.color}`} />
                  <div>
                    <h2 className="text-2xl font-bold">{category.name}</h2>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                </div>
              </div>

              {/* Rules Grid */}
              <div className="grid gap-6 md:grid-cols-2">
                {category.rules.map((rule, ruleIndex) => {
                  const isExpanded = expandedRules[`${category.id}-${ruleIndex}`];

                  return (
                    <Card key={ruleIndex} className="group relative overflow-hidden bg-background/60 backdrop-blur-sm border hover:bg-background/80 transition-all duration-300">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                      <CardHeader className="relative">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg leading-tight">{rule.title}</CardTitle>
                            <CardDescription className="mt-2">
                              {rule.description}
                            </CardDescription>
                          </div>
                          {rule.details && (
                            <button
                              onClick={() => toggleRule(category.id, ruleIndex)}
                              className="ml-2 rounded-full p-1 hover:bg-background/80 transition-colors"
                            >
                              {isExpanded ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              )}
                            </button>
                          )}
                        </div>
                      </CardHeader>

                      {rule.details && isExpanded && (
                        <CardContent className="relative pt-0">
                          <div className="rounded-md bg-background/40 backdrop-blur-sm p-4 border">
                            <ul className="space-y-2">
                              {rule.details.map((detail, detailIndex) => (
                                <li key={detailIndex} className="flex items-start gap-2 text-sm">
                                  <Badge variant="outline" className="mt-0.5 h-5 w-5 rounded-full p-0 bg-primary/10">
                                    <span className="text-xs">{detailIndex + 1}</span>
                                  </Badge>
                                  <span className="text-muted-foreground leading-relaxed">{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      )}
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto max-w-screen-xl px-4 py-6">
          <div className="flex flex-col items-center gap-2 text-center text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Goal className="h-4 w-4" />
              <span>NFL Rules Guide</span>
            </div>
            <p>Guia completo e interativo das regras da National Football League</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
