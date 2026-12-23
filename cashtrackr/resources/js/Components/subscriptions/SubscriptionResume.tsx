import { Subscription } from "@/types/subscription";
import { formatDate } from "@/utils/";
import { router } from "@inertiajs/react";
import { useState, } from "react";
import { route } from "ziggy-js";

type Props = {
    ends_at: Subscription['ends_at']
}

export default function SubscriptionResume({ ends_at }: Props) {
    const [loading, setLoading] = useState(false);

    const resumeSubscription = () => {
        setLoading(true);

        router.post(route("subscription.resume"), {}, {
            onFinish: () => {
                setLoading(false);
            },
            preserveScroll: true,
        });
    };

    return (
        <div className="rounded-2xl border border-purple-200 bg-purple-50/70 p-4 shadow-sm sm:p-5">
            <h3 className="mb-2 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">¿Cambiaste de opinión?</h3>
            <p className="mb-4 text-sm leading-6 text-slate-600 sm:text-base">
                Aún puedes reactivar tu suscripción antes del{' '}
                {formatDate(ends_at)} sin cargos adicionales.
            </p>
            <button
                onClick={resumeSubscription}
                disabled={loading}
                className="rounded-lg bg-purple-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {loading ? 'Procesando...' : 'Reactivar suscripción'}
            </button>
        </div>
    )
}
