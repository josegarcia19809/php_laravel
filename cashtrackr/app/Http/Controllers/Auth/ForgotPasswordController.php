<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\ForgotPasswordRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;

class ForgotPasswordController extends Controller
{
    //
    public function index(){

        return view('auth.forgot-password');

    }

    public function store(ForgotPasswordRequest $request){

        // Esta funcion va al modelo de user y genera el llamado de la notificacion
        $status = Password::sendResetLink([
            'email' => $request->email
        ]);

        if ($status === Password::RESET_LINK_SENT) {
            return back()->with('status', 'Hemos enviado las instrucciones a tu correo electrónico.');
        }

        return back()->withErrors(['email' => __($status)]);

    }
}

