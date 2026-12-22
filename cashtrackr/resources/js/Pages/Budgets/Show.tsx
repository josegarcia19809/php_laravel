import React, {useEffect, useState} from 'react';
import {Head, usePage} from "@inertiajs/react";
import {Budget} from "@/types/budget";
import AmountDisplay from "@/Components/AmountDisplay";
import ExpenseModal from "@/Components/ExpenseModal";
import {useExpenseModalStore} from "@/stores/expense-modal-store";
import {Category} from "@/types/category";
import {ToastContainer, toast} from 'react-toastify'
import {Expense} from "@/types/expense";
import {formatDate} from "@/utils";
import ProgressBar from "@/Components/ProgressBar";
import ExpenseDropdown from "@/Components/ExpenseDropdown";
import DeleteExpenseModal from "@/Components/DeleteExpenseModal";
import CashTrackrAgent from "@/Components/CashTrackrAgent";
import PricingTable from "@/Components/PricingTable";

type ShowProps = {
    budget: Budget;
    categories: Category[];
    spent: string
}

const Show = ({budget, categories, spent}: ShowProps) => {

    const {flash, user} = usePage().props;
    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success)
        }
    }, [flash]);


    const openCreateModal = useExpenseModalStore((state) => state.openCreateModal)

    const percentageUsed = +((+spent / +budget.amount) * 100).toFixed(2);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setProgress(percentageUsed);
        }, 150);

        return () => clearTimeout(timeout);
    }, [percentageUsed]);

    const remaining = +budget.amount - +spent;

    useEffect(() => {
        useExpenseModalStore.getState().setBudget(budget);
        useExpenseModalStore.getState().setCategories(categories);
    }, [budget, categories]);

    //console.log(user)

    return (
        <>
            <Head title={`Presupuesto: ${budget.name}`}></Head>
            <section
                className="mt-5 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="sm:flex-auto">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Presupuesto: {budget.name}</h1>
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">Maneja tu Presupuesto,
                        añade, quita o edita tus gastos
                        aquí.</p>
                </div>
                <div className="w-full sm:w-auto">
                    <a
                        href={'/dashboard'}
                        className="block w-full cursor-pointer rounded-lg bg-amber-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-200 sm:w-auto">Volver
                        a Presupuestos</a>
                </div>
            </section>

            <div className="mt-4 w-full overflow-x-auto">
                <main className='grid min-w-4xl w-full grid-cols-4 items-center gap-4'>
                    <ProgressBar percentageUsed={progress}/>
                    <AmountDisplay label="Presupuesto" amount={+budget.amount}/>
                    <AmountDisplay label="Gastado" amount={+spent}/>
                    <AmountDisplay label="Restante" amount={remaining}/>
                </main>
            </div>

            <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">Gastos</h2>
                    <button
                        className="my-2 rounded-lg bg-purple-950 px-4 py-2 text-sm font-semibold text-white cursor-pointer hover:bg-purple-800 sm:text-base"
                        onClick={openCreateModal}
                    >Nuevo Gasto
                    </button>
                </div>

                {budget.expenses.length ? (
                    <div className="mt-4 flow-root">
                        <div className="overflow-x-auto rounded-lg ring-1 ring-gray-300">
                            <div className="inline-block min-w-full align-middle">
                                <table className="relative min-w-full">
                                    <thead>
                                    <tr>
                                        <th scope="col">
                                            <span className="sr-only">Gastos</span>
                                        </th>
                                        <th scope="col">
                                            <span className="sr-only">Acciones</span>
                                        </th>
                                    </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-300 ">
                                    {budget.expenses.map((expense: Expense) => (
                                        <tr key={expense.id} className='flex justify-between items-center '>
                                            <td className={`${budget.type === 'general' ? 'pt-8' : 'pt-3'} relative px-4 pb-3 sm:px-5`}>
                                                {budget.type === 'general' && (
                                                    <p className={`absolute top-0 left-0 inline-block w-36 rounded-br-xl px-2.5 py-1
                                                text-xs font-medium ${expense.category_color}`}>
                                                        {expense.category_label}
                                                    </p>
                                                )}

                                                <p className="text-base font-semibold text-gray-700">
                                                    {expense.name}
                                                </p>
                                                <p className="text-sm font-medium text-gray-600">
                                                    {expense.amount}
                                                </p>
                                                <p className='text-sm text-gray-400'>
                                                    Agregado el {formatDate(expense.created_at)}
                                                </p>
                                            </td>
                                            <td className="flex justify-end gap-2 px-4 py-3 sm:px-5">
                                                <ExpenseDropdown expense={expense}/>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                ) : (
                    <p className="mt-6 text-center text-base text-slate-600">No Hay Gastos.
                        <button
                            type='button'
                            onClick={openCreateModal}
                            className="text-amber-500"
                        >Comienza creando uno</button>
                    </p>
                )}

            </section>
            {user.subscribed ? (
                <CashTrackrAgent budgetId={budget.id} name={user.user.name} />
            ) : (
                <div className="mt-10">
                    <PricingTable />
                </div>
            )}
            <ExpenseModal/>
            <DeleteExpenseModal/>
            <ToastContainer/>
        </>
    );
};

export default Show;
