<?php

use Illuminate\Auth\Events\Registered;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\User;
use \Illuminate\Support\Facades\Event;


uses(RefreshDatabase::class);
it('Show the registration screen', function () {
    $response = $this->get(route('register'));
    $response->assertOk();
    $response->assertStatus(200);


    $response->assertSee('Crear cuenta');
    $response->assertSee('Registrarme');
    $response->assertSeeInOrder([
        'Crear cuenta',
        'Registrarme'
    ]);

});

it('Register a new user as unverified and dispatches the registered event', function () {

    Event::fake();
    $response = $this->post(route('register.store'), [
        'name' => 'Mariana Solis',
        'email' => 'mariana@gmail.com',
        'password' => 'password',
        'password_confirmation' => 'password',
    ]);
    $response->assertRedirect(route('verification.notice'));

    $user = User::where('email', 'mariana@gmail.com')->first();
    expect($user)->not->toBeNull();
    expect($user->name)->toBe('Mariana Solis');
    expect($user->email)->toBe('mariana@gmail.com');
    expect($user->hasVerifiedEmail())->toBeFalse();

    Event::assertDispatched(Registered::class);

});

it('Should validate required fields when the request body is empty', function () {
    $response = $this->post(route('register.store'), [
        // No se mandan datos
    ]);

    $response->assertSessionHasErrors([
        'name',
        'email',
        'password',
    ]);

    $response->assertSessionHasErrors([
        'name' => 'El nombre es requerido',
        'email' => 'El email es requerido',
        'password' => 'La contraseña es requerida',
    ]);

});

it('Prevents duplicate email addresses', function () {

    User::factory()->create([
        'email' => 'mariana@gmail.com',
    ]);

    $response = $this->post(route('register.store'), [
        'name' => 'Mariana Solis',
        'email' => 'mariana@gmail.com',
        'password' => 'password',
        'password_confirmation' => 'password',
    ]);

    $response->assertRedirect();
    $response->assertSessionHasErrors([
        'email' => 'Este email ya está registrado',
    ]);

});

it('Sends the verification email notification after registration', function () {
    Notification::fake();

    $response = $this->post(route('register.store'), [
        'name' => 'Mariana Solis',
        'email' => 'mariana@gmail.com',
        'password' => 'password',
        'password_confirmation' => 'password',
    ]);

    $user = User::where('email', 'mariana@gmail.com')->first();
    Notification::assertSentTo($user, VerifyEmail::class);
});

it('verifies the user email from a signed verification link', function () {
    $user = User::factory()->unverified()->create();

    $verificationUrl = URL::temporarySignedRoute(
        'verification.verify',
        now()->addMinutes(60),
        [
            'id' => $user->id,
            'hash' => sha1($user->email),
        ]
    );

    $response = $this->actingAs($user)->get($verificationUrl);
    $response->assertRedirect(route('dashboard'));

    expect($user->hasVerifiedEmail())->toBeTrue();
});

it('does not allow an unverified user to access the dashboard', function () {
    $user = User::factory()->unverified()->create();
    $response = $this->actingAs($user)->get(route('dashboard'));
    $response->assertRedirect(route('verification.notice'));
});

it('allow a verified user to access the dashboard', function () {
    $user = User::factory()->create([
        'email_verified_at' => now(),
    ]);
    $response = $this->actingAs($user)->get(route('dashboard'));
    $response->assertOk();
});
