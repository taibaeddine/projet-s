<?php

namespace Tests\Feature;

use App\Models\Roadmap;
use App\Models\Step;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class RoadmapApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_create_a_roadmap_with_generated_steps(): void
    {
        $user = User::factory()->create();

        Sanctum::actingAs($user);

        $response = $this->postJson('/api/roadmaps', [
            'topic' => 'Laravel',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('message', 'Roadmap created successfully.')
            ->assertJsonPath('roadmap.title', 'Laravel');

        $this->assertCount(7, $response->json('roadmap.steps'));
        $this->assertDatabaseHas('roadmaps', [
            'user_id' => $user->id,
            'title' => 'Laravel',
        ]);
    }

    public function test_user_cannot_view_someone_elses_roadmap(): void
    {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();
        $roadmap = Roadmap::query()->create([
            'user_id' => $owner->id,
            'title' => 'Python',
        ]);

        Sanctum::actingAs($intruder);

        $this->getJson("/api/roadmaps/{$roadmap->id}")
            ->assertForbidden();
    }

    public function test_user_can_mark_a_step_as_completed(): void
    {
        $user = User::factory()->create();
        $roadmap = Roadmap::query()->create([
            'user_id' => $user->id,
            'title' => 'React',
        ]);
        $step = Step::query()->create([
            'roadmap_id' => $roadmap->id,
            'title' => 'Learn JSX and components',
            'completed' => false,
        ]);

        Sanctum::actingAs($user);

        $response = $this->patchJson("/api/roadmaps/{$roadmap->id}/steps/{$step->id}", [
            'completed' => true,
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('message', 'Step updated successfully.')
            ->assertJsonPath('step.completed', true);

        $this->assertDatabaseHas('steps', [
            'id' => $step->id,
            'completed' => true,
        ]);
    }
}
