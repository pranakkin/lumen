function formatItems(items) {
  if (!items || items.length === 0) return '(none provided)'
  return items.map((item) => `[${item.label}]\n${item.content}`).join('\n\n---\n\n')
}

function formatExplanations(explanations) {
  if (!explanations || explanations.length === 0) return '(no competing explanations defined)'
  return explanations
    .map(
      (e, i) =>
        `Explanation ${String.fromCharCode(65 + i)} (ID: ${e.id}): "${e.name}"\n` +
        `Current confidence: ${Math.round(e.confidence * 100)}% | Trend: ${e.trend}\n` +
        `Supporting evidence count: ${e.supportingCount} | Contradicting: ${e.contradictingCount}\n` +
        `Mechanistic description: ${e.description}`
    )
    .join('\n\n')
}

const RANKINGS_SCHEMA = `[
  {
    "rank": 1,
    "experiment_name": "Specific technical experiment name",
    "information_gain_score": 85,
    "discriminates_between": "Explanation A vs Explanation B",
    "discrimination_logic": "One to two sentences: how a positive or negative result shifts confidence between the named explanations.",
    "assay_type": "Specific assay name and platform",
    "rationale": "Two to three sentences grounded in specific prior result findings.",
    "evidence_chain": ["Specific finding from prior results citing actual data"],
    "conflicting_evidence": ["Specific uncertainty or contradiction from prior results"],
    "required_inputs": ["Specific cell type, line, reagent, or condition needed"],
    "controls_needed": ["Specific control required for interpretable results"],
    "expected_readouts": ["Specific measurable output with metric"],
    "key_failure_modes": ["Potential failure mode referencing dead paths where applicable"],
    "time_cost_tier": "Medium (1–4 weeks)",
    "why_lower_ranked": ""
  },
  {
    "rank": 2,
    "experiment_name": "Specific technical experiment name",
    "information_gain_score": 70,
    "discriminates_between": "Explanation A vs Explanation C",
    "discrimination_logic": "One to two sentences.",
    "assay_type": "Specific assay name and platform",
    "rationale": "Two to three sentences.",
    "evidence_chain": ["Specific finding"],
    "conflicting_evidence": ["Specific uncertainty"],
    "required_inputs": ["Specific input"],
    "controls_needed": ["Specific control"],
    "expected_readouts": ["Specific measurable output"],
    "key_failure_modes": ["Potential failure mode"],
    "time_cost_tier": "Quick (<1 week)",
    "why_lower_ranked": "One sentence explaining why this ranked below experiment 1."
  },
  {
    "rank": 3,
    "experiment_name": "Specific technical experiment name",
    "information_gain_score": 55,
    "discriminates_between": "Explanation B vs Explanation C",
    "discrimination_logic": "One to two sentences.",
    "assay_type": "Specific assay name and platform",
    "rationale": "Two to three sentences.",
    "evidence_chain": ["Specific finding"],
    "conflicting_evidence": ["Specific uncertainty"],
    "required_inputs": ["Specific input"],
    "controls_needed": ["Specific control"],
    "expected_readouts": ["Specific measurable output"],
    "key_failure_modes": ["Potential failure mode"],
    "time_cost_tier": "Long (>4 weeks)",
    "why_lower_ranked": "One sentence explaining why this ranked below experiment 2."
  }
]`

export function buildExperimentRankingPrompt(projectState) {
  const {
    projectName,
    priorResults,
    protocols,
    deadPaths,
    literature,
    openQuestions,
    competingExplanations,
  } = projectState

  return `You are generating structured experiment rankings for a scientific decision-support system.

OUTPUT RULES — FOLLOW EXACTLY:
- Return ONLY valid JSON. Nothing else.
- Do NOT include markdown.
- Do NOT wrap the JSON in code fences.
- Do NOT include any explanation, preamble, or text before or after the JSON.
- Your entire response must start with [ and end with ].
- Return exactly 3 objects in the array.
- Every field listed in the schema must be present in every object.
- evidence_chain, conflicting_evidence, required_inputs, controls_needed, expected_readouts, and key_failure_modes must be arrays of strings (use at least one item each).
- information_gain_score must be an integer between 0 and 100.
- time_cost_tier must be exactly one of: "Quick (<1 week)" or "Medium (1–4 weeks)" or "Long (>4 weeks)".
- why_lower_ranked must be an empty string "" for rank 1.

REQUIRED OUTPUT SCHEMA:
${RANKINGS_SCHEMA}

SCIENTIFIC CONTEXT:

PROJECT: ${projectName}

COMPETING MECHANISTIC EXPLANATIONS — rank experiments by their power to discriminate between these:
${formatExplanations(competingExplanations)}

PRIOR EXPERIMENTAL RESULTS — ground your evidence chains in these specific findings:
${formatItems(priorResults)}

PROTOCOLS ALREADY USED:
${formatItems(protocols)}

DEAD PATHS — DO NOT suggest any of these approaches:
${formatItems(deadPaths)}

LITERATURE — supporting context only, do not lead with papers:
${formatItems(literature)}

OPEN DISCRIMINATING QUESTIONS:
${openQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')}

Your response must start with [ and end with ]. No other text.`
}

export function buildRepairPrompt(rawOutput) {
  return `The following text was supposed to be a valid JSON array but failed to parse or failed schema validation. Convert it into valid JSON that exactly matches the required schema. Return ONLY the corrected JSON with no other text, no markdown, no code fences.

REQUIRED SCHEMA — your output must match this exactly:
${RANKINGS_SCHEMA}

RULES:
- Output must be a JSON array starting with [ and ending with ]
- Must contain exactly 3 objects
- Every field must be present
- evidence_chain, conflicting_evidence, required_inputs, controls_needed, expected_readouts, key_failure_modes must be arrays of strings
- information_gain_score must be a number
- time_cost_tier must be exactly one of: "Quick (<1 week)" or "Medium (1–4 weeks)" or "Long (>4 weeks)"
- why_lower_ranked must be "" for rank 1

TEXT TO REPAIR:
${rawOutput}

Return ONLY valid JSON. Start with [. End with ]. No other text.`
}

export function buildResultIntegrationPrompt(projectState, lockedExperiment, resultText) {
  const { projectName, priorResults, deadPaths, competingExplanations } = projectState

  return `You are operating as Lumen, an experimental decision system for a neuro-oncology transcriptomics team. A team has just completed an experiment and is logging their results. Your function: integrate the results into the project's experimental state, update confidence in each competing explanation, and generate revised experiment rankings.

CRITICAL RULES:
1. Update explanation confidence based only on what the result actually shows — do not hallucinate support or contradiction.
2. confidence_delta values must be between -35 and +35. Do not set any explanation to 0% confidence unless it is definitively ruled out.
3. Revised experiments must respect all dead paths — do not re-suggest ruled-out approaches.
4. Return ONLY valid JSON. No preamble, no markdown. Start with { and end with }.

PROJECT: ${projectName}

EXPERIMENT COMPLETED: ${lockedExperiment.experiment_name}

RESULTS (as reported by researcher — may be raw, unformatted):
${resultText}

CURRENT COMPETING EXPLANATIONS:
${formatExplanations(competingExplanations)}

PRIOR EXPERIMENTAL CONTEXT:
${formatItems(priorResults)}

DEAD PATHS (do not re-suggest):
${formatItems(deadPaths)}

Return a single JSON object with exactly this structure:

{
  "state_update": {
    "confirmed": <array of strings — specific findings that increase confidence in an explanation, cite actual result data>,
    "contradicted": <array of strings — specific findings that weaken an explanation>,
    "ruled_out": <array of strings — explanations or directions now eliminated by this result. Use [] if none are fully eliminated>,
    "new_discriminating_questions": <array of strings — sharp, specific questions raised by this result that the team should now prioritize>,
    "summary": <string — 2–3 sentence narrative update of project state, written for a PI who needs to know what changed and what to do next>
  },
  "updated_explanations": [
    {
      "id": <string — must exactly match an existing explanation id from the list above>,
      "confidence_delta": <integer — positive = confidence increased, negative = decreased. Range -35 to +35>,
      "trend": <string — exactly one of: "strengthening" | "weakening" | "stable" | "ruled_out">,
      "update_reason": <string — one sentence: why did this result change confidence in this explanation?>
    }
  ],
  "revised_experiments": <array of 3 experiment objects using the exact same schema as the ranking prompt — ranked by expected information gain given the updated state>,
  "arc_entry": {
    "experiment": <string — short experiment name>,
    "key_finding": <string — single most important result, one sentence>,
    "explanation_impact": <string — which explanation moved most and in which direction>,
    "next_question": <string — the single sharpest open question going forward>
  }
}

Begin your response with { and end with }. No other text.`
}
