import { Subscription } from "@/types/subscription";
import { formatDate } from "@/utils/";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { route } from "ziggy-js";

type Props = {
    next_billing_date: Subscription['next_billing_date']
}

export default function SubscriptionCancellation({ next_billing_date }: Props) {
    const [loading, setLoading] = useState(false);
    const [confirmCancel, setConfirmCancel] = useState(false);

    const cancelSubscription = () => {

        setLoading(true);

        router.post(
            route('subscription.cancel'),
            {},
            {
                onFinish: () => {
                    setLoading(false);
                    setConfirmCancel(false);
                },
                preserveScroll: true,
            }
        )

    };

    return (
        (
            <div className="rounded-2xl border border-red-200 bg-white p-4 shadow-sm sm:p-5">
                <h3 className="mb-1 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                    Cancelar Suscripción
                </h3>
                <p className="mb-4 text-sm leading-6 text-slate-600 sm:text-base">
                    Mantendrás acceso al Asistente AI hasta el final del periodo pagado {formatDate(next_billing_date)}. Después se cancelará automáticamente sin más cobros.
                </p>

                {!confirmCancel ? (
                    <button
                        onClick={() => setConfirmCancel(true)}
                        className="cursor-pointer rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-200 disabled:cursor-not-allowed disabled:opacity-50"

                    >
                        Cancelar mi suscripción
                    </button>
                ) : (
                    <div className="rounded-xl border border-red-200 bg-red-50/70 p-4">
                        <p className="mb-3 text-sm font-semibold text-slate-800">¿Estás seguro?</p>
                        <div className="flex flex-col gap-2 sm:flex-row">
                            <button
                                onClick={cancelSubscription}
                                disabled={loading}
                                className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-200 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {loading ? 'Cancelando...' : 'Sí, cancelar'}
                            </button>
                            <button
                                onClick={() => setConfirmCancel(false)}
                                disabled={loading}
                                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                No, mantener
                            </button>
                        </div>
                    </div>
                )}
            </div>
        )
    )
}
