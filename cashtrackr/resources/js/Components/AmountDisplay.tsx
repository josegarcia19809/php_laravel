import React from 'react';
import {formatCurrency} from "@/utils";

type Props = {
    label: string
    amount: number
}
const AmountDisplay = ({label, amount}: Props) => {
    return (
        <p className="flex min-h-28 flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6">
            <span className="text-sm font-medium uppercase tracking-wide text-slate-500">{label}</span>
            <span className="text-2xl font-bold tracking-tight text-slate-900 sm:text-2xl">{formatCurrency(amount)}</span>
        </p>
    );
};

export default AmountDisplay;
