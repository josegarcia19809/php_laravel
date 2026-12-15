@extends('layouts.app')

@section('title')
    Crear Presupuesto
@endsection

@section('actions')
    <div class="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
        <div>
            <h1 class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Crear presupuesto</h1>
            <p class="mt-2 text-base text-slate-500 sm:text-lg">Añade un nombre y una cantidad para comenzar.</p>
        </div>
        <div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <a href="{{ route('dashboard') }}"
               class="block w-full rounded-lg bg-amber-500 px-5 py-3 text-center text-base font-bold text-slate-950 shadow-sm transition hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 sm:w-auto">Volver a presupuestos</a>
        </div>
    </div>
@endsection

@section('dashboard-contents')
    <form method="post" action="{{route('budgets.store')}}" class="mx-auto my-8 w-full max-w-2xl space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" novalidate>
        @csrf
        <x-budget-form/>
        <input type="submit" value='Crear Presupuesto'
               class="w-full cursor-pointer rounded-lg bg-blue-950 p-3 text-base font-bold text-white transition hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2"/>
    </form>
@endsection
