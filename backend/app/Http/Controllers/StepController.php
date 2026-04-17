<?php

namespace App\Http\Controllers;

use App\Models\Roadmap;
use App\Models\Step;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class StepController extends Controller
{
    public function update(Request $request, Roadmap $roadmap, Step $step): JsonResponse
    {
        abort_unless($roadmap->isOwnedBy($request->user()), 403, 'You are not allowed to update steps in this roadmap.');
        abort_unless($step->roadmap_id === $roadmap->id, 404, 'Step not found for the selected roadmap.');

        $validated = $request->validate([
            'completed' => ['required', 'boolean'],
        ]);

        $step->update([
            'completed' => $validated['completed'],
        ]);

        return response()->json([
            'message' => 'Step updated successfully.',
            'step' => $step->fresh(),
            'roadmap' => $roadmap->fresh()->load('steps'),
        ]);
    }
}
