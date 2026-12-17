import React from 'react';
import {formatCurrency} from "@/utils";

type Props = {
    label: string
    amount: number
}
const AmountDisplay = ({label, amount}: Props) => {
    return (
        <p className="flex min-w-0 flex-col items-start gap-1">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500 sm:text-sm">{label}</span>
            <span className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">{formatCurrency(amount)}</span>
        </p>
    );
};

export default AmountDisplay;
