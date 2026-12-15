<el-dialog>
    <dialog id={{$id}} aria-labelledby="dialog-title"
            class="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
        <el-dialog-backdrop
                        class="fixed inset-0 bg-slate-950/55 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></el-dialog-backdrop>

        <div tabindex="0"
             class="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
            <el-dialog-panel
                class="relative transform overflow-hidden rounded-2xl border border-slate-200 bg-white px-5 pb-5 pt-6 text-left shadow-2xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-7 data-closed:sm:translate-y-0 data-closed:sm:scale-95">
                <div class="sm:flex sm:items-start">
                    <div
                        class="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:size-10 dark:bg-red-500/10">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon"
                             aria-hidden="true" class="size-6 text-red-600 dark:text-red-400">
                            <path
                                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                                stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                        <h3 id="dialog-title"
                            class="text-base font-semibold text-slate-900">{{$title}}</h3>
                        <div class="mt-2">
                            <p class="text-sm leading-6 text-slate-600">
                                {{ $message }}
                            </p>
                        </div>
                    </div>
                </div>
                <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                    <button type="button" command="close" commandfor="{{$id}}" class="inline-flex min-h-11 w-full min-w-28 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-700 sm:w-auto">Cancelar</button>

                    <form method="POST" action="{{ $action }}" class="w-full sm:w-auto">
                        @csrf
                        @method('DELETE')

                        <button type="submit" command="close" commandfor="dialog"
                                class="inline-flex min-h-11 w-full min-w-28 items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 sm:w-auto">
                            Eliminar
                        </button>
                    </form>
                </div>
            </el-dialog-panel>
        </div>
    </dialog>
</el-dialog>
