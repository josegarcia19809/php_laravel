<el-dropdown class="inline-block">
    <button
        class="inline-flex w-full items-center justify-center gap-x-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-500">
        Opciones
        <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true"
             class="-mr-1 size-5 text-gray-400">
            <path
                d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                clip-rule="evenodd" fill-rule="evenodd"/>
        </svg>
    </button>

    <el-menu anchor="bottom end" popover
             class="w-56 origin-top-right rounded-xl border border-slate-200 bg-white p-1 shadow-xl outline-none transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
        <div class="space-y-0.5">
            <a href="{{route('budgets.show', $budget)}}"
               class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:bg-slate-100 focus:text-slate-900 focus:outline-hidden">Ver
                Presupuesto</a>

            <a href="{{route('budgets.edit', $budget)}}"
               class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:bg-slate-100 focus:text-slate-900 focus:outline-hidden">Editar
                Presupuesto</a>

            <button
                type="button"
                command="show-modal"
                commandfor="delete-dialog-{{$budget->id}}"
                class="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50 focus:bg-red-50 focus:text-red-700 focus:outline-none"
            >
                Eliminar
            </button>
        </div>
    </el-menu>
</el-dropdown>
