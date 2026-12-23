import {Menu, MenuButton, MenuItem, MenuItems} from '@headlessui/react'
import {Expense} from "@/types/expense";
import {useDeleteExpenseStore} from '@/stores/expense-delete-store'
import {useExpenseModalStore} from "@/stores/expense-modal-store";


type ExpenseDropdownProps = {
    expense: Expense
}

export default function ExpenseDropdown({expense}: ExpenseDropdownProps) {

    const openEditModal = useExpenseModalStore(state => state.openEditModal);
    const openDeleteModal = useDeleteExpenseStore(state => state.openModal);

    return (
        <Menu as="div" className="relative inline-block">
            <MenuButton
                className="inline-flex w-full justify-center gap-x-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-300 sm:text-sm">
                Opciones
            </MenuButton>

            <MenuItems
                transition
                className="absolute right-0 z-10 mt-2 w-48 origin-top-right divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-lg outline-none transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
            >
                <div className="py-1">
                    <MenuItem>
                        <button
                            type="button"
                            onClick={() => openEditModal(expense)}
                            className="group flex w-full items-center px-4 py-2.5 text-left text-sm text-slate-700 transition data-focus:bg-slate-50 data-focus:text-slate-900"
                        >
                            Editar
                        </button>
                    </MenuItem>

                    <MenuItem>
                        <button
                            onClick={() => openDeleteModal(expense)}
                            className="group flex w-full items-center px-4 py-2.5 text-left text-sm text-red-700 transition data-focus:bg-red-50 data-focus:text-red-800 data-focus:outline-hidden"
                        >

                            Eliminar
                        </button>
                    </MenuItem>
                </div>
            </MenuItems>
        </Menu>
    )
}
