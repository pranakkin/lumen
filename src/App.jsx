import { useProjectState } from './hooks/useProjectState'
import ProjectStateVault from './components/screens/ProjectStateVault'
import ExperimentDecisionEngine from './components/screens/ExperimentDecisionEngine'
import ResultIntegration from './components/screens/ResultIntegration'

export default function App() {
  const state = useProjectState()

  return (
    <div className="min-h-screen bg-bg font-sans text-primary">
      {state.currentScreen === 'vault' && <ProjectStateVault {...state} />}
      {state.currentScreen === 'engine' && <ExperimentDecisionEngine {...state} />}
      {state.currentScreen === 'results' && <ResultIntegration {...state} />}
    </div>
  )
}
