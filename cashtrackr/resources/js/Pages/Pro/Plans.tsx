import PricingTable from "@/Components/PricingTable";
import { Head } from "@inertiajs/react";


export default function Plans() {
    return (
        <>
            <Head title="Planes" />
            <main className="dashboard-main mx-auto mt-4 w-full max-w-5xl">
                <PricingTable/>
            </main>

        </>
    )
}
