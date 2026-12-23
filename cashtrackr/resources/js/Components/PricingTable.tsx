import {router} from '@inertiajs/react';
import {useState} from 'react';
import {route} from 'ziggy-js';

export default function PricingTable() {
    const [loading, setLoading] = useState<string | null>(null);

    const subscribe = (plan: 'monthly' | 'yearly') => {
        setLoading(plan);
        router.post(route('subscription.checkout', {plan}));
    };

    return (

        <>
            <div className="mx-auto max-w-3xl text-center">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-600">CashTrackr Pro</p>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Actualiza tu cuenta a Pro y descubre funciones increíbles.</h2>
                <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">Accede a un asistente con IA que te ayuda a gestionar tus gastos:
                conversa con él y sube imágenes de tus tickets para escanearlos y registrarlos automáticamente.</p>
            </div>

            <div className="mx-auto mt-7 grid max-w-4xl grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2">
                {/* Plan Mensual */}
                <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <h3 className="text-lg font-bold text-purple-950 sm:text-xl">Mensual</h3>
                    <p className="mt-3 flex items-baseline gap-1.5">
                        <span className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">$99</span>
                        <span className="text-sm text-slate-500">/mes</span>
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm leading-5 text-slate-600">
                        <li>Asistente AI ilimitado</li>
                        <li>Escaneo de tickets</li>
                        <li>Cancela cuando quieras</li>
                    </ul>
                    <button
                        onClick={() => subscribe('monthly')}
                        disabled={loading !== null}
                        className="mt-6 min-h-11 w-full cursor-pointer rounded-lg bg-purple-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-200 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading === 'monthly' ? 'Cargando...' : 'Obtener PRO Mensual'}
                    </button>
                </div>

                {/* Plan Anual */}
                <div className="relative flex flex-col rounded-2xl border-2 border-purple-900 bg-white p-5 shadow-sm sm:p-6">
                    <span className="absolute -top-3 right-4 rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-950">
                        2 Meses Gratis
                    </span>
                    <h3 className="text-lg font-bold text-purple-950 sm:text-xl">Anual</h3>
                    <p className="mt-3 flex items-baseline gap-1.5">
                        <span className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">$990</span>
                        <span className="text-sm text-slate-500">/año</span>
                    </p>
                    <p className="mt-1 text-sm text-slate-500">Equivale a $82.5/mes</p>
                    <ul className="mt-4 space-y-2.5 text-sm leading-5 text-slate-600">
                        <li>Todo lo del plan mensual</li>
                        <li>2 meses gratis</li>
                        <li>Soporte prioritario</li>
                    </ul>
                    <button
                        onClick={() => subscribe('yearly')}
                        disabled={loading !== null}
                        className="mt-6 min-h-11 w-full cursor-pointer rounded-lg bg-purple-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-200 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading === 'yearly' ? 'Cargando...' : 'Obtener PRO Anual'}
                    </button>
                </div>
            </div>
        </>
    );
}
