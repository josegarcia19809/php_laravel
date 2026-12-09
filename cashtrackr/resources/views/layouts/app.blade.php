@extends('layouts.base')

@section('contents')
    <div>
        @yield('actions')
    </div>
    <main class="dashboard-main">
        @yield('dashboard-contents')
    </main>
@endsection
