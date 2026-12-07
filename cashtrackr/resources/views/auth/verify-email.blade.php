@extends("layouts.auth")

@section('title')
    Confirma tu cuenta
@endsection
@section('auth-content')
    <div class="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-6">
        <div class="flex size-11 items-center justify-center rounded-full bg-amber-100 text-amber-700">
            <svg class="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                 aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H4.5a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5
                      0A2.25 2.25 0 0 0 19.5 4.5H4.5a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07
                      1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"/>
            </svg>
        </div>

        <p class="mt-5 text-lg font-bold text-slate-800">Revisa tu bandeja de entrada</p>
        <p class="mt-2 leading-7 text-slate-600">
            Tu cuenta fue creada con éxito. Te enviamos un correo para confirmarla; abre el enlace que contiene para
            continuar.
        </p>

        <p class="mt-5 border-t border-amber-200 pt-4 text-sm leading-6 text-slate-500">
            Si no lo ves en unos minutos, revisa tu carpeta de correo no deseado.
        </p>

        @if(session('success'))
            <x-alert type="success" :message="session('success')"/>
        @endif

        <form method="post" action="{{route('verification.send')}}">
            <input type="submit"
                   value="Reenviar correo de verificación"
                   class="ui-submit-button"
            />
        </form>
    </div>
@endsection
