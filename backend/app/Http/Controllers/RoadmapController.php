<?php

namespace App\Http\Controllers;

use App\Models\Roadmap;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class RoadmapController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $roadmaps = $request->user()
            ->roadmaps()
            ->with('steps')
            ->latest()
            ->get();

        return response()->json([
            'roadmaps' => $roadmaps,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'topic' => ['required', 'string', 'max:255'],
        ]);

        $topic = trim($validated['topic']);

        $roadmap = DB::transaction(function () use ($request, $topic) {
            $roadmap = $request->user()->roadmaps()->create([
                'title' => $topic,
            ]);

            $steps = collect($this->buildLearningSteps($topic))
                ->map(fn (string $title) => ['title' => $title]);

            $roadmap->steps()->createMany($steps->all());

            return $roadmap->load('steps');
        });

        return response()->json([
            'message' => 'Roadmap created successfully.',
            'roadmap' => $roadmap,
        ], 201);
    }

    public function show(Request $request, Roadmap $roadmap): JsonResponse
    {
        abort_unless($roadmap->isOwnedBy($request->user()), 403, 'You are not allowed to access this roadmap.');

        return response()->json([
            'roadmap' => $roadmap->load('steps'),
        ]);
    }

    /**
     * @return list<string>
     */
    private function buildLearningSteps(string $topic): array
    {
        return [
            "Understand the fundamentals of {$topic}",
            "Set up the tools and environment you need for {$topic}",
            "Study the core concepts and terminology used in {$topic}",
            "Practice {$topic} with focused exercises and examples",
            "Build a small hands-on project using {$topic}",
            "Review intermediate patterns and best practices for {$topic}",
            "Create a portfolio-ready project to demonstrate your {$topic} skills",
        ];
    }
}
