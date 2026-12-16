import React, {useEffect} from 'react';
import {Head, usePage} from "@inertiajs/react";
import {Budget} from "@/types/budget";
import AmountDisplay from "@/Components/AmountDisplay";
import ExpenseModal from "@/Components/ExpenseModal";
import {useExpenseModalStore} from "@/stores/expense-modal-store";
import {Category} from "@/types/category";
import {ToastContainer, toast} from 'react-toastify'

type ShowProps = {
    budget: Budget;
    categories: Category[];
}

const Show = ({budget, categories}: ShowProps) => {

    const {flash} = usePage().props;

    const openCreateModal = useExpenseModalStore((state) => state.openCreateModal)


    useExpenseModalStore.getState().setBudget(budget);
    useExpenseModalStore.getState().setCategories(categories);

    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success)
        }
    })

    return (
        <>
            <Head title={`Presupuesto: ${budget.name}`}></Head>
            <section
                className="mt-8 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div className="sm:flex-auto">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Presupuesto: {budget.name}</h1>
                    <p className="mt-2 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">Maneja tu Presupuesto,
                        añade, quita o edita tus gastos
                        aquí.</p>
                </div>
                <div className="w-full sm:w-auto">
                    <a
                        href={'/dashboard'}
                        className="block w-full cursor-pointer rounded-xl bg-amber-500 px-5 py-3 text-center text-base font-semibold text-white shadow-sm transition hover:bg-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-200 sm:w-auto">Volver
                        a Presupuestos</a>
                </div>
            </section>

            <main className='mt-6 grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:gap-6'>

                <div className='space-y-5'>
                    <AmountDisplay label="Presupuesto" amount={+budget.amount}/>
                    <AmountDisplay label="Gastado" amount={0}/>
                    <AmountDisplay label="Restante" amount={0}/>

                </div>
            </main>

            <section className="p-10 lg:px-5 shadow-lg mt-10">
                <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-black">Gastos</h2>
                    <button
                        className="bg-purple-950 hover:bg-purple-800 px-5 py-2 my-5 rounded-lg text-white font-bold text-xl cursor-pointer"
                        onClick={openCreateModal}
                    >Nuevo Gasto
                    </button>
                </div>
            </section>
            <ExpenseModal/>
            <ToastContainer/>
        </>
    );
};

export default Show;
