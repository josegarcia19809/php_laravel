import React from 'react';
import {useForm} from "@inertiajs/react";
import {useExpenseModalStore} from "@/stores/expense-modal-store";
import Ziggy from "@/ziggy";
import {route} from 'ziggy-js'
import InputError from "@/Components/InputErrors";
import {DialogTitle} from "@headlessui/react";

const ExpenseForm = () => {

    const budget = useExpenseModalStore(state => state.budget);
    const expense = useExpenseModalStore(state => state.expense);
    const categories = useExpenseModalStore(state => state.categories);

    const closeModal = useExpenseModalStore((state) => state.closeModal);

    const isEditing = !!expense;

    if (!budget) {
        return null
    }

    const {data, setData, post, put, errors, reset, processing} = useForm({
        name: expense?.name ?? '',
        amount: expense?.amount ?? '',
        category: expense?.category ?? '',
    })

    const submit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isEditing && expense) {
            put(route('expense.update', [budget.id, expense.id]), {
                onSuccess: () => {
                    reset();
                    closeModal()
                },
                preserveScroll: true,
            })
            return;
        }

        post(route('expense.store', budget.id), {
            onSuccess: () => {
                reset();
                closeModal()
            },
            preserveScroll: true,
        })
    }

    return (
        <>
            <DialogTitle as="h3" className="mt-2 text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {isEditing ? 'Editar gasto' : 'Nuevo Gasto'}
            </DialogTitle>


            <div className='flex justify-center px-1 py-4 sm:px-2 sm:py-5'>
                <form onSubmit={submit} className='flex w-full flex-col gap-4'>
                    <div className='space-y-1.5'>
                        <label htmlFor="name" className='block text-sm font-semibold text-slate-700'>Nombre Gasto</label>
                        <input
                            id='name'
                            type="text"
                            placeholder="Nombre del gasto"
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-100"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && <InputError>{errors.name}</InputError>}
                    </div>

                    <div className='space-y-1.5'>
                        <label htmlFor="amount" className='block text-sm font-semibold text-slate-700'>Cantidad Gasto</label>
                        <input
                            id='amount'
                            type="number"
                            placeholder="Cantidad"
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-100"
                            value={data.amount}
                            onChange={(e) => setData('amount', e.target.value)}
                        />
                        {errors.amount && <InputError>{errors.amount}</InputError>}
                    </div>

                    {budget.type == 'general' && (
                        <div className='space-y-1.5'>
                            <label htmlFor="category" className='block text-sm font-semibold text-slate-700'>Categoría Gasto</label>
                            <select
                                name="category"
                                id="category"
                                className='w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-100'
                                value={data.category}
                                onChange={e => setData('category', e.target.value)}
                            >

                                <option value="">Selecciona Categoría</option>
                                {categories.map(category => <option key={category.value}
                                                                    value={category.value}>{category.label}</option>)}
                            </select>
                            {errors.category && <InputError>{errors.category}</InputError>}
                        </div>

                    )}

                    <button disabled={processing} type="submit"
                            className="mt-1 min-h-11 w-full cursor-pointer rounded-lg bg-purple-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-200 disabled:cursor-not-allowed disabled:opacity-50">
                        {processing
                            ? 'Guardando...'
                            : isEditing
                                ? 'Actualizar Gasto'
                                : 'Agregar Gasto'}
                    </button>
                </form>
            </div>
        </>
    );
};

export default ExpenseForm;
