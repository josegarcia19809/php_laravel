import {Subscription} from "@/types/subscription";
import {formatDate} from "@/utils";

type Props = {
    isYearly: boolean;
    color: string;
    status_label: Subscription['status_label'];
    price: number;
}

export default function SubscriptionStatus({isYearly, color, status_label, price}: Props) {

    return (
        <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Plan actual
          </span>
                    <h2 className="mt-1 flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                        PRO {isYearly ? 'Anual' : 'Mensual'}
                    </h2>
                </div>
                <div className="text-left sm:text-right">
                    <div className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        ${price}
                        <span className="text-sm font-medium text-slate-500 sm:text-base">
                           / {isYearly ? 'año' : 'mes'}
                        </span>
                    </div>
                </div>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4 text-sm">
                <div className={`rounded-xl border px-4 py-3 ${color}`}>
                    <div className="font-semibold">{status_label.text} </div>
                    {
                        status_label.date ? (
                            <p className="mt-1 text-sm leading-6 text-slate-700">
                                {status_label.description} {' '}
                                <span className="font-medium">
                                    {formatDate(status_label.date)}
                                </span>
                            </p>
                        ) : (<p>{status_label.description}</p>)
                    }
                </div>
            </div>
        </div>
    )
}
