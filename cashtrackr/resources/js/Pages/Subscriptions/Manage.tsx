import React from 'react';
import {Subscription} from "@/types/subscription";
import SubscriptionStatus from "@/Components/subscriptions/SubscriptionStatus";
import SubscriptionUpgrade from "@/Components/subscriptions/SubscriptionUpgrade";
import SubscriptionDowngrade from "@/Components/subscriptions/SubscriptionDowngrade";
import SubscriptionCancellation from "@/Components/subscriptions/SubscriptionCancellation";
import SubscriptionResume from "@/Components/subscriptions/SubscriptionResume";
import AppLayout from "@/Layouts/AppLayout";


type Props = {
    subscription: Subscription;
}

const statusColors = {
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    yellow: 'bg-amber-50 text-amber-700 border-amber-200',
    orange: 'bg-orange-50 text-orange-700 border-orange-200',
    red: 'bg-red-50 text-red-700 border-red-200',
    gray: 'bg-slate-50 text-slate-700 border-slate-200',
};

const Manage = ({subscription}: Props) => {

    const title = 'Administra tu suscripción';
    const isYearly = subscription.plan === 'yearly';

    return (
        <AppLayout title={title}>
            <div className="mx-auto w-full max-w-3xl">
                <div className="mb-6 sm:mb-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-600">Cuenta y facturación</p>
                    <h1 className="mb-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        {title}
                    </h1>

                    <p className="max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                        Cambia tu Plan, Cancela o Reactiva tu Suscripción cuando quieras
                    </p>
                </div>

                <SubscriptionStatus
                    isYearly={isYearly}
                    price={subscription.price}
                    status_label={subscription.status_label}
                    color={statusColors[subscription.status_label.color]}
                />

                {subscription.on_grace_period ? (
                    <SubscriptionResume ends_at={subscription.ends_at}/>
                ) : (
                    <>
                        {!isYearly && <SubscriptionUpgrade/>}
                        {isYearly &&
                            <SubscriptionDowngrade
                                next_billing_date={subscription.next_billing_date}
                                ends_at={subscription.ends_at}
                            />
                        }

                        <SubscriptionCancellation
                            next_billing_date={subscription.next_billing_date}

                        />
                    </>
                )}
            </div>
        </AppLayout>
    );
};

export default Manage;
