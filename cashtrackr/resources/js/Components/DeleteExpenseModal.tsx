import {Dialog, DialogPanel, DialogTitle, DialogBackdrop} from '@headlessui/react'
import {useDeleteExpenseStore} from '@/stores/expense-delete-store'
import {useExpenseModalStore} from "@/stores/expense-modal-store";
import {router} from '@inertiajs/react';
import {route} from 'ziggy-js';

export default function DeleteExpenseModal() {

    const budget = useExpenseModalStore(state => state.budget);
    const open = useDeleteExpenseStore(state => state.open)
    const expense = useDeleteExpenseStore(state => state.expense)
    const closeModal = useDeleteExpenseStore(state => state.closeModal)

    if (!budget || !expense) {
        return null
    }
    const handleDelete = () => {
        router.delete(
            route('expenses.destroy', {
                budget: budget.id,
                expense: expense.id
            }), {
                onSuccess: () => {
                    closeModal()
                },
                preserveScroll: true,

            })
    }

    return (
        <Dialog open={open} onClose={closeModal} className="relative z-10">
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-slate-950/55 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
            />

            <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                    <DialogPanel
                        transition
                        className="relative transform overflow-hidden rounded-2xl border border-slate-200 bg-white px-4 py-5 text-left shadow-2xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-closed:sm:translate-y-0 data-closed:sm:scale-95"
                    >

                        <div className="sm:flex sm:items-start">
                            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                                <DialogTitle as="h3" className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                                    Eliminar Gasto: {expense?.name}
                                </DialogTitle>
                                <div className="mt-2">
                                    <p className="text-sm leading-6 text-slate-600 sm:text-base">
                                        ¿Deseas eliminar este gasto? Un gasto eliminado. no se puede recuperar
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                            <button
                                type="button"
                                onClick={() => { handleDelete() }}
                                className="inline-flex min-h-10 w-full justify-center rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-200 sm:ml-3 sm:w-auto"
                            >
                                Eliminar
                            </button>
                            <button
                                type="button"
                                onClick={closeModal}
                                className="mt-3 inline-flex min-h-10 w-full justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200 sm:mt-0 sm:w-auto"
                            >
                                Cancelar
                            </button>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    )
}
