@extends('layouts.app')

@section('title', 'Acceso denegado')

@section('contents')
    <div class="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
        <h1 class="text-6xl font-bold tracking-tight text-blue-950">403</h1>
        <p class="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            {{ $exception->getMessage() ?: 'No tienes permiso para acceder a este recurso.' }}
        </p>
        <a href="{{ route('dashboard') }}"
           class="mt-6 inline-flex rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white transition hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2">
            Regresar
        </a>
    </div>
@endsection
