@props(['type'=>'success', 'message'=>''])

@php
    $colors = [
    'success'=>'border-emerald-200 bg-emerald-50 text-emerald-900',
    'error'=>'border-red-200 bg-red-50 text-red-900',
    ];

    $class = $colors[$type] ?? $colors['success'];
@endphp


@if($message)
    <div class="flex gap-3 rounded-xl border p-4 {{ $class }}" role="status">
        <svg class="mt-0.5 size-5 shrink-0 {{ $type === 'error' ? 'text-red-600' : 'text-emerald-600' }}" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            @if($type === 'error')
                <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM8.28 7.22a.75.75 0 0 0-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 1 0 1.06 1.06L10 11.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L11.06 10l1.72-1.72a.75.75 0 0 0-1.06-1.06L10 8.94 8.28 7.22Z" clip-rule="evenodd" />
            @else
                <path fill-rule="evenodd" d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.31a1 1 0 0 1-1.42-.004l-3.75-3.84a1 1 0 1 1 1.43-1.398l3.04 3.113 6.54-6.596a1 1 0 0 1 1.404.001Z" clip-rule="evenodd" />
            @endif
        </svg>
        <p class="text-sm leading-6 font-medium">{{ $message }}</p>
    </div>
@endif
