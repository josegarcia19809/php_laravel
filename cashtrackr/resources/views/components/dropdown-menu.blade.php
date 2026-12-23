<el-dropdown class="inline-block">
    <button
        class="flex items-center rounded-full p-1 text-amber-400 transition hover:bg-white/10 hover:text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-900">
        <span class="sr-only">Open options</span>
        <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" class="size-8">
            <path
                d="M10 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM10 8.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM11.5 15.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"/>
        </svg>
    </button>

    <el-menu anchor="bottom end" popover
             class="w-56 origin-top-right rounded-xl border border-slate-200 bg-white p-1 shadow-xl outline-none transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
        <div class="py-1">
            <a href="{{route('dashboard')}}"
               class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:bg-slate-100 focus:text-slate-900 focus:outline-hidden">Panel
                de Administración</a>
            <a href="{{route('settings.profile')}}"
               class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:bg-slate-100 focus:text-slate-900 focus:outline-hidden">Ajustes</a>
            <a href="{{route('settings.password')}}"
               class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:bg-slate-100 focus:text-slate-900 focus:outline-hidden">Cambiar
                Password</a>
            @if(auth()->user()->subscribed())
                <a href="{{route('subscription.manage')}}"
                   class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50
            focus:bg-slate-100 focus:text-slate-900 focus:outline-hidden">Mi Suscripción</a>
            @endif
            <form action="{{route('logout.store')}}" method="POST">
                @csrf
                <button type="submit"
                        class="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50 focus:bg-red-50 focus:text-red-700 focus:outline-hidden">
                    Cerrar Sesión
                </button>
            </form>
        </div>
    </el-menu>
</el-dropdown>
