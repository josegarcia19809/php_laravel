<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>{{ config('app.name', 'Laravel') }} - @yield('title')</title>
    <meta name="csrf-token" content="{{csrf_token()}}"/>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    @fonts

    <!-- Styles / Scripts -->
    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif

    <script src="https://cdn.jsdelivr.net/npm/@tailwindplus/elements@1" type="module"></script>
</head>
<body>

<header class="bg-purple-950 py-5">
    <div class="mx-auto flex w-full max-w-6xl flex-col items-center lg:flex-row lg:justify-between">
        <div class="w-full max-w-100">
            <a href="{{route('home')}}">
                <img src="{{asset('img/logo.svg')}}" alt="CashTrackr Logo" class="w-full block">
            </a>
        </div>
        <nav class="flex w-full flex-col items-center gap-3 lg:w-auto lg:flex-row lg:gap-4">
            @auth
                <x-subscription-badge/>
                <p class="text-center">Bienvenido, {{auth()->user()->name}}</p>
                <x-dropdown-menu/>

            @else
                @if(Route::has('login'))
                    <a
                        href="{{route('login')}}"
                        class="text-white font-bold uppercase p-2"
                    >
                        Iniciar Sesión
                    </a>

                    <a
                        href="{{route('register')}}"
                        class="font-bold uppercase border-2 border-amber-500 px-5 py-2 text-amber-500"
                    >
                        Crear Cuenta
                    </a>
                @endif
            @endauth
        </nav>
    </div>
</header>

@if(session('success'))
    <div>
        <x-alert :message="session('success')"/>
    </div>
@endif

@yield('contents')

</body>
</html>
