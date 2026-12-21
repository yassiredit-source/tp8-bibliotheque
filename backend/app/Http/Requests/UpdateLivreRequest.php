<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $presence = $this->isMethod('put') ? ['required'] : ['sometimes', 'required'];

        return [
            'titre' => array_merge($presence, ['string', 'max:255']),
            'auteur' => array_merge($presence, ['string', 'max:150']),
            'prix' => array_merge($presence, ['numeric', 'min:0']),
            'quantite' => array_merge($presence, ['integer', 'min:0']),
        ];
    }

    public function messages(): array
    {
        return [
            'titre.required' => 'Le titre est obligatoire.',
            'titre.max' => 'Le titre ne doit pas dépasser 255 caractères.',
            'auteur.required' => "L'auteur est obligatoire.",
            'auteur.max' => "L'auteur ne doit pas dépasser 150 caractères.",
            'prix.required' => 'Le prix est obligatoire.',
            'prix.numeric' => 'Le prix doit être un nombre.',
            'prix.min' => 'Le prix doit être positif ou nul.',
            'quantite.required' => 'La quantité est obligatoire.',
            'quantite.integer' => 'La quantité doit être un nombre entier.',
            'quantite.min' => 'La quantité doit être positive ou nulle.',
        ];
    }
}