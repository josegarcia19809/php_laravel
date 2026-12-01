@extends("layouts.auth")

@section('title')
    Administra tus presupuestos
@endsection
@section('auth-content')
    <div class="mt-8 space-y-6">
        @if(session('success'))
            <div class="flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900" role="status">
                <svg class="mt-0.5 size-5 shrink-0 text-emerald-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fill-rule="evenodd" d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.31a1 1 0 0 1-1.42-.004l-3.75-3.84a1 1 0 1 1 1.43-1.398l3.04 3.113 6.54-6.596a1 1 0 0 1 1.404.001Z" clip-rule="evenodd" />
                </svg>
                <p class="text-sm leading-6 font-medium">{{ session('success') }}</p>
            </div>
        @endif

        <section class="rounded-xl border border-slate-200 bg-slate-50 p-6" aria-labelledby="welcome-title">
            <p class="text-sm font-semibold uppercase tracking-[0.16em] text-amber-700">Panel principal</p>
            <h2 id="welcome-title" class="mt-2 text-xl font-bold text-slate-800">Todo listo para empezar</h2>
            <p class="mt-2 leading-7 text-slate-600">
                Crea tu primer presupuesto y lleva un control claro de tus ingresos y gastos.
            </p>
        </section>
    </div>
@endsection
