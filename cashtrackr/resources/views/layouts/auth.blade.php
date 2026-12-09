@extends('layouts.base')

@section('contents')
    <main class="mx-auto mt-8 w-full max-w-2xl p-6 sm:mt-12 sm:p-10">
        <h1 class="font-bold text-4xl">@yield('title')</h1>
        @yield('auth-content')
    </main>
@endsection
