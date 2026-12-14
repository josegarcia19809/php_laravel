@extends("layouts.app")

@section('title')
    Administra tus presupuestos
@endsection

@section('actions')
    <div class="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
        <div>
            <p class="text-sm font-semibold uppercase tracking-[0.16em] text-amber-700">Panel principal</p>
            <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Administra tus presupuestos</h1>
            <p class="mt-2 max-w-2xl text-base text-slate-500 sm:text-lg">Administra tus presupuestos en esta sección</p>
        </div>
        <div class="w-full sm:w-auto">
            <a href="{{route('budgets.create')}}"
               class="block w-full rounded-lg bg-amber-500 px-5 py-3 text-center text-base font-bold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-400 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 sm:w-auto">Nuevo presupuesto</a>
        </div>
    </div>
@endsection

@section('dashboard-contents')
    <div class="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <section class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="budgets-title">
            <h2 id="budgets-title" class="text-lg font-bold text-slate-800">Tus presupuestos</h2>
            <p class="mt-2 text-sm leading-6 text-slate-500">Aquí aparecerán los presupuestos que crees.</p>
        </section>
    </div>
@endsection
