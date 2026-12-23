@extends('layouts.auth')

@section('title')
    Olvide mi Password
@endsection

@section('auth-content')

    @if (session('status'))
        <div class="mt-10 space-y-5 text-center" role="status">
            <x-alert type="success" :message="session('status')" />
            <p class="text-gray-700">Revisa tu bandeja de entrada y sigue el enlace para crear una contraseña nueva.</p>
            <a href="{{ route('login') }}" class="inline-block text-indigo-950 underline">Volver a iniciar sesión</a>
        </div>
    @else
    <form method="POST" action="{{ route('password.email') }}" class="mt-10 space-y-5" novalidate>
        @csrf
        <div class="flex flex-col gap-2">
            <label class="font-bold text-2xl" for="email">Email</label>

            <input id="email" type="email" placeholder="Email de Registro"
                   class="w-full border border-gray-300 p-3 rounded-lg" name="email" value="{{ old('email') }}" />
        </div>

        <x-input-error field="email" />

        <input type="submit" value='Enviar Instrucciones'
               class="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-bold  text-xl cursor-pointer" />
    </form>
    @endif
@endsection
