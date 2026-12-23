import { router } from "@inertiajs/react"
import { route } from "ziggy-js"
import { useState } from "react"

export default function SubscriptionUpgrade() {

    const [loading, setLoading] = useState<boolean>(false)

    const swapPlan = (newPlan: string) => {
        setLoading(true)
        router.post(
            route('subscription.swap', newPlan),
            {},
            {
                onFinish: () => {
                    setLoading(false)
                },
                preserveScroll: true,
            }
        )
    }

    return (
        <div className="mb-4 rounded-2xl border border-purple-900 bg-gradient-to-br from-purple-950 to-slate-900 p-4 shadow-sm sm:p-6">
            <div className="flex items-start gap-4">
                <div className="flex-1">
                    <h3 className="mb-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                        Upgrade a Anual y ahorra
                    </h3>
                    <p className="mb-4 text-sm leading-6 text-purple-50 sm:text-base">
                        Paga $990 al año en lugar de $1,188 ($99 × 12).
                        <strong> Te ahorras $198 al año</strong> — el equivalente a 2 meses gratis.
                    </p>
                    <button
                        className="cursor-pointer rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-200/40 disabled:cursor-not-allowed disabled:opacity-50"
                        onClick={() => swapPlan('yearly')}
                    >
                        {loading ? 'Procesando...' : 'Upgrade a Anual'}
                    </button>
                    <p className="mt-3 text-xs leading-5 text-purple-100">
                        Solo pagas la diferencia proporcional al tiempo que te queda del mes actual.
                    </p>
                </div>
            </div>
        </div>
    )
}
