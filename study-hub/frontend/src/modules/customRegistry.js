import { defineAsyncComponent, h } from 'vue'

const customs = {
  RomanConverter: () => import('./customs/RomanConverter.vue'),
  MentalSprint: () => import('./customs/MentalSprint.vue'),
  MultiplicationBoard: () => import('./customs/MultiplicationBoard.vue'),
  DivisionBoard: () => import('./customs/DivisionBoard.vue'),
  PemdasGenerator: () => import('./customs/PemdasGenerator.vue'),
  PracticeWorksheet: () => import('./customs/PracticeWorksheet.vue'),
  ProblemsLab: () => import('./customs/ProblemsLab.vue'),
  AlphabetOrder: () => import('./customs/AlphabetOrder.vue'),
  FlashcardsSpeak: () => import('./customs/FlashcardsSpeak.vue'),
  CoordinateClickMap: () => import('./customs/CoordinateClickMap.vue'),
  RadarCaptureLab: () => import('./customs/RadarCaptureLab.vue'),
  CoordGridGenerator: () => import('./customs/CoordGridGenerator.vue'),
  MapPointsHub: () => import('./customs/MapPointsHub.vue'),
  ConstellationCanvas: () => import('./customs/ConstellationCanvas.vue'),
  ContinentsOceansLab: () => import('./customs/ContinentsOceansLab.vue'),
  WindRoseSpeak: () => import('./customs/WindRoseSpeak.vue'),
  TheoryTrueFalse: () => import('./customs/TheoryTrueFalse.vue'),
  CenturyCalculator: () => import('./customs/CenturyCalculator.vue'),
  DragClassify: () => import('./customs/DragClassify.vue'),
  AgesDragLab: () => import('./customs/AgesDragLab.vue'),
  RomanWorkshopLab: () => import('./customs/RomanWorkshopLab.vue'),
  CategorySorterTimed: () => import('./customs/CategorySorterTimed.vue'),
  ContextSynonymLab: () => import('./customs/ContextSynonymLab.vue'),
  RomanDetectiveLab: () => import('./customs/RomanDetectiveLab.vue'),
  AlphaOrderLab: () => import('./customs/AlphaOrderLab.vue'),
  ComicWorkshop: () => import('./customs/ComicWorkshop.vue'),
  CircuitExplorer: () => import('./customs/CircuitExplorer.vue'),
  SituationsLab: () => import('./customs/SituationsLab.vue'),
  RaeSimulator: () => import('./customs/RaeSimulator.vue'),
  AbbreviationLab: () => import('./customs/AbbreviationLab.vue'),
  DictTypesLab: () => import('./customs/DictTypesLab.vue'),
  MasterQuiz: () => import('./customs/MasterQuiz.vue'),
  PunctuationSorter: () => import('./customs/PunctuationSorter.vue'),
  PunctuationWorkshop: () => import('./customs/PunctuationWorkshop.vue'),
  EmailComposer: () => import('./customs/EmailComposer.vue'),
  TimedChoiceLab: () => import('./customs/TimedChoiceLab.vue'),
  RomanClockLab: () => import('./customs/RomanClockLab.vue'),
  PrintableRomanSheet: () => import('./customs/PrintableRomanSheet.vue'),
  SyllableTonicaLab: () => import('./customs/SyllableTonicaLab.vue'),
  SyllableSplitLab: () => import('./customs/SyllableSplitLab.vue'),
  GenderNumberLab: () => import('./customs/GenderNumberLab.vue'),
  PillChoiceLab: () => import('./customs/PillChoiceLab.vue'),
  WordChipHuntLab: () => import('./customs/WordChipHuntLab.vue'),
  EmatInfiniteLab: () => import('./customs/EmatInfiniteLab.vue'),
  PapInfiniteTrainer: () => import('./customs/PapInfiniteTrainer.vue'),
  VerbLab: () => import('./customs/VerbLab.vue'),
  SpaceMissionLab: () => import('./customs/SpaceMissionLab.vue'),
  AccentGenerator: () => import('./customs/AccentGenerator.vue'),
  AdjGenerator: () => import('./customs/AdjGenerator.vue'),
  PolisemiaFitxa: () => import('./customs/PolisemiaFitxa.vue'),
  WordwallAccentLab: () => import('./customs/WordwallAccentLab.vue'),
  DecimalPowerLab: () => import('./customs/DecimalPowerLab.vue'),
  RoundingLab: () => import('./customs/RoundingLab.vue'),
  MetricLadderLab: () => import('./customs/MetricLadderLab.vue'),
  DecimalMultLab: () => import('./customs/DecimalMultLab.vue'),
  PolygonInspector: () => import('./customs/PolygonInspector.vue'),
  CartesianStreetGrid: () => import('./customs/CartesianStreetGrid.vue'),
  DigitProductOptimizer: () => import('./customs/DigitProductOptimizer.vue'),
  DecimalsUnitatsWorksheet: () => import('./customs/DecimalsUnitatsWorksheet.vue'),
  FunctionRobotLab: () => import('./customs/FunctionRobotLab.vue'),
  CubesFunctionGameLab: () => import('./customs/CubesFunctionGameLab.vue'),
  ConstantCalculatorLab: () => import('./customs/ConstantCalculatorLab.vue'),
  SubmarineIntegersLab: () => import('./customs/SubmarineIntegersLab.vue'),
  FuncionsEntersWorksheet: () => import('./customs/FuncionsEntersWorksheet.vue'),
  AreaPerimeterGridLab: () => import('./customs/AreaPerimeterGridLab.vue'),
  PerimetresAreesWorksheet: () => import('./customs/PerimetresAreesWorksheet.vue'),
  RiverCivilizationsMapLab: () => import('./customs/RiverCivilizationsMapLab.vue'),
  IberianPeoplesLab: () => import('./customs/IberianPeoplesLab.vue'),
  ColonitzadorsExamLab: () => import('./customs/ColonitzadorsExamLab.vue'),
  RomanHispaniaLab: () => import('./customs/RomanHispaniaLab.vue'),
  RomanBuildingsTallerLab: () => import('./customs/RomanBuildingsTallerLab.vue'),
  EdatAntigaWorksheet: () => import('./customs/EdatAntigaWorksheet.vue'),
  IrregularVerbsArenaLab: () => import('./customs/IrregularVerbsArenaLab.vue'),
  IrregularVerbsOralCoachLab: () => import('./customs/IrregularVerbsOralCoachLab.vue'),
  IrregularVerbsSoundboardLab: () => import('./customs/IrregularVerbsSoundboardLab.vue'),
  IrregularVerbsWorksheet: () => import('./customs/IrregularVerbsWorksheet.vue'),
  MatesExamSimulacreLab: () => import('./customs/MatesExamSimulacreLab.vue'),
  MontsenyPlanesLab: () => import('./customs/MontsenyPlanesLab.vue'),
}

const resolvedCache = new Map()

const LoadErrorFallback = {
  render() {
    return h('div', { class: 'ex-block' }, [
      h('p', { class: 'ex-prompt', style: 'margin: 0 0 0.5rem;' }, 'S’ha publicat una actualització de la web. Recarrega la pàgina per carregar aquest exercici.'),
      h('button', {
        type: 'button',
        class: 'btn-check-answer',
        onClick: () => window.location.reload(),
      }, '🔄 Recarregar pàgina'),
    ])
  },
}

export function resolveCustomComponent(name) {
  const loader = customs[name]
  if (!loader) return null
  if (!resolvedCache.has(name)) {
    resolvedCache.set(
      name,
      defineAsyncComponent({
        loader,
        errorComponent: LoadErrorFallback,
        delay: 150,
        timeout: 15000,
      }),
    )
  }
  return resolvedCache.get(name)
}
