<div class="flex flex-col gap-2">
    <label class="text-sm font-semibold text-slate-700" for="name">Nombre</label>

    <input
        id="name"
        type="text"
        placeholder="Nombre del Presupuesto. Ej. Boda, Casa, Graduación, Semana"
        class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/15"
        name="name"
        value="{{old('name', $budget?->name)}}"
    >

    <x-input-error field="name"/>
</div>


<div class="flex flex-col gap-2">
    <label class="text-sm font-semibold text-slate-700" for="amount">Cantidad</label>

    <input
        id="amount"
        type="number"
        min="0"
        step="1"
        placeholder="Cantidad de Presupuesto"
        class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/15"
        name="amount"
        value="{{old('amount', $budget?->amount)}}"
    />
    <x-input-error field="amount"/>
</div>

<div class="flex flex-col gap-2">
    <div class="flex gap-2 items-center">
        <label class="text-sm font-semibold text-slate-700" for="type">Tipo de presupuesto</label>
        <div class="relative inline-block group">
            <button
                type="button" aria-label="Información sobre los tipos de presupuesto"
                class="flex size-5 items-center justify-center rounded-full bg-blue-950 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500">
                i
            </button>
            <div
                class="invisible absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-3 text-xs leading-5 text-white opacity-0 shadow-lg
                group-hover:opacity-100 group-hover:visible
                group-focus-within:opacity-100 group-focus-within:visible
                transition-all duration-200 space-y-3">
                <p><span class="font-bold">Presupuesto General</span> te permite almacenar gastos con categorías, ideal
                    para presupuestos semanales o mensuales.</p>
                <p><span class="font-bold">Proyecto</span> te permite almacenar gastos relacionados como una graduación,
                    boda o remodelación.</p>
            </div>
        </div>
    </div>


    <select id="type" name="type" class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/15">
        <option value="">Tipo de Presupuesto</option>
        <option value="general"
            {{old('type', $budget->type->value ?? '') ==='general' ? 'selected': ''}}
        >General - Con Categorías
        </option>
        <option value="goal"
            {{old('type', $budget->type->value ?? '') ==='goal' ? 'selected': ''}}
        >Proyecto
        </option>
    </select>

    <x-input-error field="type"/>
</div>
