'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Progress } from '@/components/ui/progress'
import { CheckCircle2, CreditCard, Zap } from 'lucide-react'
import type { Plan } from '@/lib/types'
import { DEVELOPER } from '@/lib/types'
import { toast } from 'sonner'

export function BillingView() {
  const [plans, setPlans] = useState<Plan[] | null>(null)

  useEffect(() => {
    fetch('/api/plans')
      .then((r) => r.json())
      .then(setPlans)
      .catch(() => {})
  }, [])

  if (!plans) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-96 rounded-2xl bg-slate-800/60" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* credits overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-slate-900/50 border-slate-800 sm:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-400">Credits remaining this cycle</div>
                <div className="mt-1 text-3xl font-extrabold">
                  4,312 <span className="text-base font-medium text-slate-500">/ 5,000</span>
                </div>
              </div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Zap className="h-6 w-6" />
              </span>
            </div>
            <Progress value={86} className="mt-4 h-2 bg-slate-800" />
            <p className="mt-3 text-xs text-slate-500">
              Current plan: <span className="text-emerald-400 font-semibold">Growth</span> · renews in 18 days · 1 credit ≈ 1 call minute
            </p>
          </CardContent>
        </Card>
        <Card className="bg-slate-900/50 border-slate-800">
          <CardContent className="p-6">
            <div className="text-sm text-slate-400">Spend this month</div>
            <div className="mt-1 text-3xl font-extrabold">$132.40</div>
            <p className="mt-2 text-xs text-slate-500">vs. $187.10 last month</p>
            <Badge variant="outline" className="mt-4 border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
              29% under budget
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* plans */}
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <Card
            key={p.id}
            className={`relative bg-slate-900/50 ${
              p.popular ? 'border-emerald-500/50 shadow-xl shadow-emerald-500/10' : 'border-slate-800'
            }`}
          >
            {p.popular && (
              <Badge className="absolute -top-2.5 left-5 bg-emerald-500 text-slate-950 font-semibold">Current plan</Badge>
            )}
            <CardContent className="p-6">
              <div className="font-semibold text-lg">{p.name}</div>
              <p className="mt-1 text-xs text-slate-400">{p.tagline}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold">${p.priceMonthly}</span>
                <span className="text-sm text-slate-500">/mo</span>
              </div>
              <p className="text-[11px] text-slate-500">
                {p.credits.toLocaleString()} credits · ${p.priceYearly}/yr annually
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {p.features.split('|').map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className={`mt-6 w-full ${
                  p.popular
                    ? 'border border-slate-700 bg-transparent hover:bg-slate-800 text-slate-200'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold'
                }`}
                variant={p.popular ? 'outline' : 'default'}
                onClick={() => toast.success(`Checkout for ${p.name} would open here — Stripe/Paystack ready.`)}
              >
                <CreditCard className="h-4 w-4 mr-1.5" />
                {p.popular ? 'Manage subscription' : `Upgrade to ${p.name}`}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-slate-900/50 border-slate-800 border-dashed">
        <CardContent className="p-5 text-sm text-slate-400 flex items-start gap-3">
          <CreditCard className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          <p>
            Payment gateway integration points (Stripe, Paystack) are scaffolded in the API layer. For
            custom billing integrations or white-label deployments, contact the developer on WhatsApp{' '}
            <a href={DEVELOPER.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-medium hover:underline">
              {DEVELOPER.whatsappDisplay}
            </a>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
