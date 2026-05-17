import { useState, useCallback } from 'react'
import { GBM_DEMO_PROJECT, EMPTY_PROJECT } from '../lib/demoData'
import { callClaude, callClaudeText } from '../lib/anthropic'
import { buildExperimentRankingPrompt, buildResultIntegrationPrompt, buildRepairPrompt } from '../lib/prompts'

// ---- Rankings validation ----

const RANKING_REQUIRED_KEYS = [
  'rank', 'experiment_name', 'information_gain_score', 'discriminates_between',
  'discrimination_logic', 'assay_type', 'rationale', 'evidence_chain',
  'conflicting_evidence', 'required_inputs', 'controls_needed', 'expected_readouts',
  'key_failure_modes', 'time_cost_tier', 'why_lower_ranked',
]

const ARRAY_KEYS = [
  'evidence_chain', 'conflicting_evidence', 'required_inputs',
  'controls_needed', 'expected_readouts', 'key_failure_modes',
]

function validateRankingsResponse(data) {
  if (!Array.isArray(data)) return { valid: false, reason: 'Response is not an array' }
  if (data.length === 0) return { valid: false, reason: 'Array is empty' }
  for (const item of data) {
    for (const key of RANKING_REQUIRED_KEYS) {
      if (!(key in item)) return { valid: false, reason: `Missing required key: "${key}"` }
    }
    for (const key of ARRAY_KEYS) {
      if (!Array.isArray(item[key])) return { valid: false, reason: `"${key}" must be an array` }
    }
    if (typeof item.information_gain_score !== 'number') {
      const coerced = Number(item.information_gain_score)
      if (isNaN(coerced)) return { valid: false, reason: 'information_gain_score must be numeric' }
      item.information_gain_score = coerced
    }
  }
  return { valid: true }
}

function tryParseRankings(text) {
  const attempts = [
    () => JSON.parse(text),
    () => { const m = text.match(/\[[\s\S]*\]/); return m ? JSON.parse(m[0]) : null },
    () => { const m = text.match(/\{[\s\S]*\}/); return m ? [JSON.parse(m[0])] : null },
  ]
  for (const attempt of attempts) {
    try {
      const parsed = attempt()
      if (parsed !== null) {
        const v = validateRankingsResponse(parsed)
        if (v.valid) {
          console.log('[Lumen] Rankings parsed and validated successfully')
          return { ok: true, data: parsed }
        }
        console.warn('[Lumen] Rankings parsed but validation failed:', v.reason)
        return { ok: false, data: null }
      }
    } catch { /* try next */ }
  }
  return { ok: false, data: null }
}

export function useProjectState() {
  // Core project data
  const [projectState, setProjectState] = useState(EMPTY_PROJECT)

  // Navigation
  const [currentScreen, setCurrentScreen] = useState('vault')

  // Engine screen state
  const [rankedExperiments, setRankedExperiments] = useState([])
  const [lockedExperiment, setLockedExperiment] = useState(null)

  // Results screen state
  const [resultText, setResultText] = useState('')
  const [stateUpdate, setStateUpdate] = useState(null)
  const [revisedExperiments, setRevisedExperiments] = useState([])
  const [explanationDeltas, setExplanationDeltas] = useState({})
  const [researchArc, setResearchArc] = useState([])

  // Loading and error
  const [isLoading, setIsLoading] = useState(false)
  const [loadingPhase, setLoadingPhase] = useState('')
  const [error, setError] = useState(null)

  // ---- Project mutations ----

  const loadDemo = useCallback(() => {
    setProjectState(GBM_DEMO_PROJECT)
    setRankedExperiments([])
    setLockedExperiment(null)
    setStateUpdate(null)
    setRevisedExperiments([])
    setResearchArc([])
    setExplanationDeltas({})
    setError(null)
    setResultText('')
  }, [])

  const resetProject = useCallback(() => {
    setProjectState(EMPTY_PROJECT)
    setRankedExperiments([])
    setLockedExperiment(null)
    setStateUpdate(null)
    setRevisedExperiments([])
    setResearchArc([])
    setExplanationDeltas({})
    setError(null)
    setResultText('')
    setCurrentScreen('vault')
  }, [])

  const updateProjectName = useCallback((name) => {
    setProjectState((prev) => ({ ...prev, projectName: name }))
  }, [])

  const addItem = useCallback((category, item) => {
    // category is one of: 'priorResults' | 'protocols' | 'deadPaths' | 'literature'
    setProjectState((prev) => ({
      ...prev,
      [category]: [...prev[category], { id: `item-${Date.now()}`, ...item }],
    }))
  }, [])

  const removeItem = useCallback((category, id) => {
    setProjectState((prev) => ({
      ...prev,
      [category]: prev[category].filter((item) => item.id !== id),
    }))
  }, [])

  const addOpenQuestion = useCallback((question) => {
    if (!question.trim()) return
    setProjectState((prev) => ({
      ...prev,
      openQuestions: [...prev.openQuestions, question.trim()],
    }))
  }, [])

  const removeOpenQuestion = useCallback((index) => {
    setProjectState((prev) => ({
      ...prev,
      openQuestions: prev.openQuestions.filter((_, i) => i !== index),
    }))
  }, [])

  // ---- API actions ----

  async function runRankingPipeline(projectSnapshot) {
    const prompt = buildExperimentRankingPrompt(projectSnapshot)
    const rawText = await callClaudeText(prompt)
    console.log('[Lumen] Raw rankings response:', rawText)

    let result = tryParseRankings(rawText)

    if (!result.ok) {
      console.warn('[Lumen] First parse/validation failed — attempting repair pass...')
      const repairText = await callClaudeText(buildRepairPrompt(rawText))
      console.log('[Lumen] Repair response:', repairText)
      result = tryParseRankings(repairText)
    }

    if (!result.ok) {
      throw new Error("We couldn't generate ranked recommendations for this run. Please try again.")
    }

    return result.data
  }

  const generateRankings = useCallback(async () => {
    setError(null)
    setIsLoading(true)
    setLoadingPhase('ranking')
    setCurrentScreen('engine')
    setRankedExperiments([])
    setLockedExperiment(null)

    try {
      const ranked = await runRankingPipeline(projectState)
      setRankedExperiments(ranked)
    } catch (err) {
      setError(err.message || "We couldn't generate ranked recommendations. Please try again.")
    } finally {
      setIsLoading(false)
      setLoadingPhase('')
    }
  }, [projectState])

  const regenerateRankings = useCallback(async () => {
    setError(null)
    setIsLoading(true)
    setLoadingPhase('ranking')
    setRankedExperiments([])
    setLockedExperiment(null)

    try {
      const ranked = await runRankingPipeline(projectState)
      setRankedExperiments(ranked)
    } catch (err) {
      setError(err.message || "We couldn't generate ranked recommendations. Please try again.")
    } finally {
      setIsLoading(false)
      setLoadingPhase('')
    }
  }, [projectState])

  const lockExperiment = useCallback((experiment) => {
    setLockedExperiment(experiment)
  }, [])

  const integrateResults = useCallback(async () => {
    if (!lockedExperiment || !resultText.trim()) return
    setError(null)
    setIsLoading(true)
    setLoadingPhase('integration')
    setStateUpdate(null)
    setRevisedExperiments([])

    try {
      const result = await callClaude(
        buildResultIntegrationPrompt(projectState, lockedExperiment, resultText)
      )

      // Capture raw deltas for UI display before applying them
      if (result.updated_explanations && Array.isArray(result.updated_explanations)) {
        const deltaMap = {}
        result.updated_explanations.forEach((u) => {
          deltaMap[u.id] = u.confidence_delta
        })
        setExplanationDeltas(deltaMap)
      }

      // Apply confidence deltas to projectState
      if (result.updated_explanations && Array.isArray(result.updated_explanations)) {
        setProjectState((prev) => ({
          ...prev,
          competingExplanations: prev.competingExplanations.map((exp) => {
            const update = result.updated_explanations.find((u) => u.id === exp.id)
            if (!update) return exp
            const newConf = Math.max(0.05, Math.min(0.99, exp.confidence + update.confidence_delta / 100))
            return {
              ...exp,
              confidence: newConf,
              trend: update.trend,
            }
          }),
          // Add the result as a new prior result entry
          priorResults: [
            ...prev.priorResults,
            {
              id: `result-${Date.now()}`,
              label: `Result: ${lockedExperiment.experiment_name}`,
              content: resultText,
            },
          ],
        }))
      }

      setStateUpdate(result.state_update)
      setRevisedExperiments(result.revised_experiments || [])

      // Append to research arc
      if (result.arc_entry) {
        setResearchArc((prev) => [
          ...prev,
          {
            id: `arc-${Date.now()}`,
            stepLabel: `Cycle ${prev.length + 1}`,
            ...result.arc_entry,
          },
        ])
      }
    } catch (err) {
      setError(err.message || 'Unknown error integrating results.')
    } finally {
      setIsLoading(false)
      setLoadingPhase('')
    }
  }, [lockedExperiment, resultText, projectState])

  const runAnotherCycle = useCallback(() => {
    setLockedExperiment(null)
    setResultText('')
    setStateUpdate(null)
    setExplanationDeltas({})
    setRankedExperiments(revisedExperiments.length > 0 ? revisedExperiments : [])
    setRevisedExperiments([])
    setError(null)
    setCurrentScreen('engine')
  }, [revisedExperiments])

  const clearError = useCallback(() => setError(null), [])

  // ---- Derived state ----

  const hasMinimumState =
    projectState.priorResults.length > 0 && projectState.openQuestions.length > 0

  const coverageScores = {
    priorResults: Math.min(projectState.priorResults.length / 3, 1),
    protocols: Math.min(projectState.protocols.length / 2, 1),
    deadPaths: Math.min(projectState.deadPaths.length / 2, 1),
    literature: Math.min(projectState.literature.length / 3, 1),
    openQuestions: Math.min(projectState.openQuestions.length / 3, 1),
  }

  return {
    // State
    projectState,
    currentScreen,
    rankedExperiments,
    lockedExperiment,
    resultText,
    stateUpdate,
    revisedExperiments,
    researchArc,
    explanationDeltas,
    isLoading,
    loadingPhase,
    error,
    hasMinimumState,
    coverageScores,
    // Actions
    setCurrentScreen,
    setResultText,
    loadDemo,
    resetProject,
    updateProjectName,
    addItem,
    removeItem,
    addOpenQuestion,
    removeOpenQuestion,
    generateRankings,
    regenerateRankings,
    lockExperiment,
    integrateResults,
    runAnotherCycle,
    clearError,
  }
}
