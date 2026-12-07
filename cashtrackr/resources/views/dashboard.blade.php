@extends("layouts.auth")

@section('title')
    Administra tus presupuestos
@endsection
@section('auth-content')
    <div class="mt-8 space-y-6">
        @if(session('success'))
            <x-alert :message="session('success')"/>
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
