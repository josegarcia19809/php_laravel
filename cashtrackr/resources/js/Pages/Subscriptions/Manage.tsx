import React, {useEffect} from 'react';
import {Subscription} from "@/types/subscription";
import SubscriptionStatus from "@/Components/subscriptions/SubscriptionStatus";
import SubscriptionUpgrade from "@/Components/subscriptions/SubscriptionUpgrade";
import SubscriptionDowngrade from "@/Components/subscriptions/SubscriptionDowngrade";
import {ToastContainer, toast} from "react-toastify";
import {usePage} from "@inertiajs/react";
import SubscriptionCancellation from "@/Components/subscriptions/SubscriptionCancellation";


type Props = {
    subscription: Subscription;
}

const statusColors = {
    green: 'bg-green-50 text-green-600 border-green-200',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    gray: 'bg-gray-50 text-gray-700 border-gray-200',
};

const Manage = ({subscription}: Props) => {

    const title = 'Administra tu suscripción';
    const isYearly = subscription.plan === 'yearly';

    const {flash, user} = usePage().props;
    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }

        if (flash.error) {
            toast.error(flash.error);
        }
    }, [flash]);


    return (
        <>
            <h1 className="text-3xl font-black mb-2">
                {title}
            </h1>

            <p className="text-gray-500 mb-8">
                Cambia tu Plan, Cancela o Reactiva tu Suscripción cuando quieras
            </p>

            <SubscriptionStatus
                isYearly={isYearly}
                price={subscription.price}
                status_label={subscription.status_label}
                color={statusColors[subscription.status_label.color]}
            />

            {subscription.on_grace_period ? (
                <p>Suscripción cancelada</p>
                // <SubscriptionResume ends_at={subscription.ends_at} />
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

            <ToastContainer/>
        </>
    );
};

export default Manage;
