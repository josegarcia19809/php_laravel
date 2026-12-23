import {Subscription} from "@/types/subscription";
import {formatDate} from "@/utils";

type Props = {
    next_billing_date: Subscription['next_billing_date']
    ends_at: Subscription['ends_at']
}

export default function SubscriptionDowngrade({ next_billing_date, ends_at }: Props) {
    return (
        <div className="mb-4 rounded-2xl border border-blue-100 bg-blue-50 p-4 shadow-sm sm:p-5">
            <h3 className="mb-1 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Estás en el plan Anual
            </h3>
            <p className="text-sm leading-6 text-slate-600 sm:text-base">
                Si deseas cambiar a mensual, puedes cancelar tu suscripción
                actual. Mantendrás acceso hasta el {formatDate(ends_at || next_billing_date)} {' '}
                y después podrás suscribirte al plan mensual.
            </p>
        </div>
    )
}
