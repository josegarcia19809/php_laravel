@props(['field', 'value'])


@error($field)
<p class="text-sm font-medium text-red-600" role="alert">{{$message}}</p>
@enderror
