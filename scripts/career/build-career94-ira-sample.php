<?php

declare(strict_types=1);

// Run with the sibling API checkout (or an explicitly selected API revision).
$api = $argv[1] ?? throw new InvalidArgumentException('Pass the fap-api backend directory.');
$source = $api.'/resources/assessment/career-v1/questions.json';
require $api.'/app/Services/Assessment/Scorers/CareerAssessmentScorer.php';

$scorer = new App\Services\Assessment\Scorers\CareerAssessmentScorer();
$form = $scorer->questionnaire();
$target = [
    'interest' => ['R' => 4, 'I' => 5, 'A' => 3, 'S' => 2, 'E' => 2, 'C' => 3],
    'style' => ['coordination' => 3, 'method_discretion' => 4, 'task_switching' => 2, 'external_contact' => 3, 'physical_activity' => 3],
    'value' => ['predictable_hours' => 5, 'learning_support' => 4, 'stable_income' => 5, 'visible_benefit' => 3, 'advancement_path' => 3, 'flexible_location' => 3],
];
$context = [
    'career_stage' => 'transition',
    'experience' => 'two_to_five',
    'education' => 'degree',
    'exploration_goal' => 'adjacent_move',
    'training_budget' => 'up_to_3m',
    'experience_areas' => 'operations',
    'night_shifts' => 'cannot',
    'travel' => null,
];
$answers = [];
foreach ($form['items'] as $item) {
    $section = $item['section'];
    $axis = $item['axis'];
    $answers[$item['id']] = $section === 'context'
        ? $context[$axis]
        : (($item['reverse'] ?? false) ? 6 - $target[$section][$axis] : $target[$section][$axis]);
}
if (count($answers) !== 94 || $form['items'][0]['id'] !== 'career_v1_001') {
    throw new LogicException('The Career94 form contract changed.');
}

echo json_encode([
    'questionnaireSha256' => hash_file('sha256', $source),
    'firstQuestion' => [
        'id' => $form['items'][0]['id'],
        'text' => $form['items'][0]['text'],
        'anchors' => $form['anchors']['interest'],
        'skip' => $form['unknown_option'],
    ],
    'answers' => $answers,
    'profile' => $scorer->score('career_v1', $answers),
], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR).PHP_EOL;
