@extends("layouts.app")

@section('title')
    Administra tus presupuestos
@endsection

@section('actions')
    <div
        class="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
        <div>
            <p class="text-sm font-semibold uppercase tracking-[0.16em] text-amber-700">Panel principal</p>
            <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Administra tus
                presupuestos</h1>
            <p class="mt-2 max-w-2xl text-base text-slate-500 sm:text-lg">Administra tus presupuestos en esta
                sección</p>
        </div>
        <div class="w-full sm:w-auto">
            <a href="{{route('budgets.create')}}"
               class="block w-full rounded-lg bg-amber-500 px-5 py-3 text-center text-base font-bold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-400 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 sm:w-auto">Nuevo
                presupuesto</a>
        </div>
    </div>
@endsection

@section('dashboard-contents')
    @if(count($budgets)>0)
        <div class="mx-auto mt-8 w-full max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
            <div class="flow-root">
            <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                <div class="inline-block min-w-full align-middle">
                    <table class="relative min-w-full">
                        <thead>
                        <tr>
                            <th scope="col">
                                <span class="sr-only">Presupuestos</span>
                            </th>

                            <th scope="col">
                                <span class="sr-only">Acciones</span>
                            </th>
                        </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-200">
                        @foreach($budgets as $budget)
                            <tr class="flex items-center justify-between">
                                <td class="pt-10 pb-5 px-10 relative">
                                    <p class=" absolute top-0 left-0 inline-block px-3 py-1 rounded-br-2xl
                                    text-sm font-medium w-40
                                    {{$budget->isGeneral() ? 'bg-indigo-100 text-indigo-800' : 'bg-orange-100 text-orange-800'}}">
                                        {{$budget->isGeneral() ? 'General' : 'Proyecto'}}
                                    </p>
                                    <a
                                        class="block wrap-break-word text-xl font-bold text-slate-800 sm:text-2xl"
                                        href="{{route('budgets.show', $budget)}}"
                                    >{{$budget->name}}</a>
                                    <p class="mt-1 text-base font-medium text-slate-500 sm:text-lg">${{$budget->amount}}</p>
                                </td>
                                <td class="flex justify-end gap-3 px-4 py-6 sm:px-6">
                                    <x-budget-dropdown
                                        :budget="$budget"
                                    />
                                    <x-confirm-delete
                                        :id="'delete-dialog-'.$budget->id"
                                        :title="'Eliminar presupuesto: '.$budget->name"
                                        message="Esta acción no se puede deshacer"
                                        :action="route('budgets.destroy', $budget)"
                                    />

                                </td>
                            </tr>
                        @endforeach
                        </tbody>
                    </table>
                </div>
            </div>
            </div>
        </div>
    @else
        <p class="text-center text-xl mt-10 ">No Hay Presupuestos.
            <a href="{{ route('budgets.create') }}" class="text-amber-500">Comienza creando uno</a>
        </p>
    @endif
@endsection
