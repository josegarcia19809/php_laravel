@extends('layouts.app')

@section('title')
    Administrador de Presupuestos impulsado por IA
@endsection

@section('contents')
    <section class="relative overflow-hidden bg-purple-950">
        <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-5 lg:gap-12">
                <div class="space-y-6 sm:space-y-7 lg:col-span-3">
                    <div
                        class="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-white/5 px-3.5 py-1.5 text-amber-300">
                        <span class="text-xs font-semibold uppercase tracking-wider sm:text-sm">
                            Impulsado por IA
                        </span>
                    </div>

                    <h1 class="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Controla tus gastos.<br>
                        Alcanza tus <span class="text-amber-500">metas.</span>
                    </h1>
                    <p class="max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
                        CashTrackr es la app inteligente que te ayuda a gestionar tus gastos,
                        crear presupuestos y tomar mejores decisiones financieras con el poder de la IA.
                    </p>

                    <div class="pt-1">
                        <a href="{{ route('register')}} "
                           class="inline-flex min-h-12 items-center justify-center rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold uppercase tracking-wide text-slate-950 shadow-sm transition hover:bg-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-200/40 sm:px-8 sm:text-base">
                            Obtener Cuenta Gratis
                        </a>
                    </div>

                    <div class="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-2 xl:grid-cols-4">
                        <div class="flex flex-col items-start gap-2 rounded-xl border border-white/10 bg-white/5 p-4">
                            <div
                                class="flex size-11 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/10">
                                <img src="{{ asset('img/icon_01.svg') }}" class="w-8"  alt=""/>
                            </div>
                            <h4 class="text-base font-semibold text-white">IA Avanzada</h4>
                            <p class="text-sm leading-5 text-slate-300">CashTrackr está impulsado por IA.</p>
                        </div>
                        <div class="flex flex-col items-start gap-2 rounded-xl border border-white/10 bg-white/5 p-4">
                            <div
                                class="flex size-11 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/10">
                                <img src="{{ asset('img/icon_02.svg') }}" class="w-8"  alt=""/>
                            </div>
                            <h4 class="text-base font-semibold text-white">Presupuestos</h4>
                            <p class="text-sm leading-5 text-slate-300">Crea y ajusta presupuestos fácilmente</p>
                        </div>
                        <div class="flex flex-col items-start gap-2 rounded-xl border border-white/10 bg-white/5 p-4">
                            <div
                                class="flex size-11 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/10">
                                <img src="{{ asset('img/icon_03.svg') }}" class="w-8"  alt=""/>
                            </div>
                            <h4 class="text-base font-semibold text-white">Categorías</h4>
                            <p class="text-sm leading-5 text-slate-300">Organiza cada gasto a tu manera</p>
                        </div>
                        <div class="flex flex-col items-start gap-2 rounded-xl border border-white/10 bg-white/5 p-4">
                            <div
                                class="flex size-11 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/10">
                                <img src="{{ asset('img/icon_04.svg') }}" class="w-8"  alt=""/>
                            </div>
                            <h4 class="text-base font-semibold text-white">100% Seguro</h4>
                            <p class="text-sm leading-5 text-slate-300">Tus datos y privacidad son nuestra prioridad</p>
                        </div>
                    </div>

                </div>

                <div class="relative hidden min-h-136 lg:col-span-2 lg:block">

                    <div class="relative z-10">
                        <img src="{{ asset('img/1.png') }}" alt="App preview" class="mx-auto w-full max-w-88">
                    </div>

                    <div class="absolute bottom-8 right-0 z-10 xl:-right-4">
                        <div
                            class="w-60 rounded-2xl border border-white/15 bg-slate-900/75 p-4 shadow-2xl backdrop-blur-md">
                            <div class="mb-3 flex items-center gap-3">
                                <div class="flex size-9 items-center justify-center rounded-full bg-amber-500">🤖
                                </div>
                                <h3 class="text-base font-semibold text-white">Asistente IA</h3>
                            </div>
                            <p class="text-white">
                                Estoy analizando tus gastos y encontré 3 formas de ahorrar este mes...
                            </p>
                        </div>

                        <div
                            class="ml-5 mt-4 w-60 rounded-2xl border border-white/15 bg-slate-900/75 p-4 shadow-2xl backdrop-blur-md">
                            <div class="mb-3 flex items-center gap-3">
                                <div class="flex size-9 items-center justify-center rounded-full bg-amber-500">🎯
                                </div>
                                <div>
                                    <h3 class="text-base font-semibold text-white">Presupuesto por meta</h3>
                                    <p class="text-sm text-amber-400">Remodelación</p>
                                </div>
                            </div>
                            <p class="mb-2 text-lg font-bold text-white">
                                $300 <span class="text-xs text-gray-400 font-normal">/ $500</span>
                            </p>
                            <div class="w-full bg-white/10 rounded-full h-1.5">
                                <div class="bg-amber-500 h-1.5 rounded-full" style="width: 60%"></div>
                            </div>
                            <p class="text-right text-xs text-gray-400 mt-1">60%</p>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    </section>

    <svg class="-mb-px block h-12 w-full sm:h-20" viewBox="0 0 900 40.5" preserveAspectRatio="none"
         xmlns="http://www.w3.org/2000/svg">
        <path fill="oklch(29.1% 0.149 302.717)"
              d="M0,24l21.5,1c21.5,1,64.5,3,107.3,4.2,42.9,1.1,85.5,1.5,128.4,1,42.8-.5,85.8-1.9,128.6-1.7,42.9.2,85.5,1.8,128.4.5,42.8-1.3,85.8-5.7,128.6-7.7,42.9-2,85.5-1.6,128.4.4,42.8,2,85.8,5.6,107.3,7.5l21.5,1.8V0H0v24Z" />
    </svg>


    <main class="dashboard-main bg-linear-to-b from-violet-50 via-slate-50 to-slate-50 px-4 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-36 lg:px-8">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="space-y-3">
                <p class="text-xs font-bold uppercase tracking-[0.16em] text-purple-800 sm:text-sm">Visualiza, entiende, decide</p>
                <p class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">Todo en <span class="text-amber-600">un solo lugar</span></p>
                <p class="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                    Organiza tus finanzas, visualiza tus gastos por categorías y mantén el control de tu presupuesto en
                    tiempo
                    real.
                </p>
            </div>
            <div class="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-5 lg:gap-10">

                <div class="lg:col-span-2">
                    <img src="{{ asset('img/2.png') }}" alt="Imagen chat IA" class="mx-auto w-full max-w-lg rounded-2xl" />
                </div>

                <section class="flex flex-col justify-center divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm sm:px-6 lg:col-span-3">

                    <article class="flex items-start gap-4 px-2 py-5 sm:px-3 sm:py-6">
                        <div class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-purple-200 bg-purple-50">
                            <svg class="size-5 text-purple-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                      d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                      d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                            </svg>
                        </div>
                        <div>
                            <h3 class="text-base font-semibold text-slate-900 sm:text-lg">Gráficas claras</h3>
                            <p class="mt-1 text-sm leading-6 text-slate-600">Visualiza tus gastos con gráficos intuitivos y fáciles de
                                entender.</p>
                        </div>
                    </article>

                    <article class="flex items-start gap-4 px-2 py-5 sm:px-3 sm:py-6">
                        <div class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-amber-50">
                            <svg class="size-5 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <h3 class="text-base font-semibold text-slate-900 sm:text-lg">Presupuestos flexibles</h3>
                            <p class="mt-1 text-sm leading-6 text-slate-600">Crea presupuestos por categoría y ajústalos cuando lo necesites.
                            </p>
                        </div>
                    </article>

                    <article class="flex items-start gap-4 px-2 py-5 sm:px-3 sm:py-6">
                        <div class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-purple-200 bg-purple-50">
                            <svg class="size-5 text-purple-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                      d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <div>
                            <h3 class="text-base font-semibold text-slate-900 sm:text-lg">Inteligencia Artificial</h3>
                            <p class="mt-1 text-sm leading-6 text-slate-600">Agrega Gastos, Pregunta sobre tu presupuestos o Registra tus Tickets de Compra</p>
                        </div>
                    </article>

                    <article class="flex items-start gap-4 px-2 py-5 sm:px-3 sm:py-6">
                        <div
                            class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-amber-50">
                            <svg class="size-5 text-amber-700" fill="none" stroke="currentColor"
                                 viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                      d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                            </svg>
                        </div>
                        <div>
                            <h3 class="text-base font-semibold text-slate-900 sm:text-lg">Sincroniza todo</h3>
                            <p class="mt-1 text-sm leading-6 text-slate-600">Tus datos siempre seguros y disponibles en todos tus
                                dispositivos.</p>
                        </div>
                    </article>
            </section>
        </div>
        </div>
    </main>

    <footer class="bg-purple-950 px-4 py-7 sm:py-8">
        <p class="text-center text-sm font-medium text-amber-400">Todos los derechos reservados {{ date('Y') }} &copy;</p>
    </footer>
@endsection
