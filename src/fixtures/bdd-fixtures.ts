import { test as base } from 'playwright-bdd';
import { LoginPage } from '../pages/login.page';
import { WellDetailsPage } from '../pages/Trajectory/well-details.page';
import { PlanVersionPage } from '../pages/Trajectory/plan-version.page';
import { WellPlanConsiderationPage } from '../pages/Trajectory/well-plan-consideration.page';
import { TargetsSizingPage } from '../pages/Trajectory/targets-sizing.page';
import { DirectionalPlotPage } from '../pages/Trajectory/directional-plot.page';
import { ThreeDPlotPage } from '../pages/Trajectory/three-d-plot.page';
import { CfLadderTcPlotPage } from '../pages/Trajectory/cf-ladder-tc-plot.page';
import { AntiCollisionOverviewPage } from '../pages/Trajectory/anti-collision-overview.page';
import { RiskAssessmentPage } from '../pages/Trajectory/risk-assessment.page';
import { WellPlanningChecklistPage } from '../pages/Trajectory/well-planning-checklist.page';
import { DesVerificationChecklistPage } from '../pages/Trajectory/des-verification-checklist.page';
import { OffsetWellDetailsPage } from '../pages/Offset Well Analysis/offset-well-details.page';
import { OffsetWellRunDetailsPage } from '../pages/Offset Well Analysis/offset-well-run-details.page';
import { DdrSummaryPage } from '../pages/Offset Well Analysis/ddr-summary.page';
import { NoDrillingSurprisesPage } from '../pages/Offset Well Analysis/no-drilling-surprises.page';
import { SectionObjectivesAndKpisPage } from '../pages/Engineering & Modeling/Drilling Engineering/section-objectives-and-kpis.page';
import { RiskManagementPrognosisPage } from '../pages/Engineering & Modeling/Drilling Engineering/risk-management-prognosis.page';
import { LessonsLearnedFromOffsetsPage } from '../pages/Engineering & Modeling/Drilling Engineering/lessons-learned-from-offsets.page';
import { BestPracticeConsideredPage } from '../pages/Engineering & Modeling/Drilling Engineering/best-practice-considered.page';
import { BhaPage } from '../pages/Engineering & Modeling/Drilling Engineering/bha.page';
import { BitHoleOpenerDetailsPage } from '../pages/Engineering & Modeling/Drilling Engineering/bit-hole-opener-details.page';
import { OptimumOperatingWindowPage } from '../pages/Engineering & Modeling/Drilling Engineering/optimum-operating-window.page';
import { WhipstockOverviewPage } from '../pages/Engineering & Modeling/Drilling Engineering/whipstock-overview.page';
import { WhipstockMltChecklistPage } from '../pages/Engineering & Modeling/Drilling Engineering/whipstock-mlt-checklist.page';
import { DrillingEngineeringDesChecklistPage } from '../pages/Engineering & Modeling/Drilling Engineering/drilling-engineering-des-checklist.page';
import { AppendixPage } from '../pages/Engineering & Modeling/Drilling Engineering/appendix.page';
import { SubsurfaceSectionObjectivesAndKpisPage } from '../pages/Engineering & Modeling/Subsurface/section-objectives-and-kpis.page';
import { WellTargetsSubsurfaceSummaryPage } from '../pages/Engineering & Modeling/Subsurface/well-targets-subsurface-summary.page';
import { SubsurfaceLessonsLearnedPage } from '../pages/Engineering & Modeling/Subsurface/lessons-learned-from-offsets.page';
import { SubsurfaceBestPracticePage } from '../pages/Engineering & Modeling/Subsurface/best-practice-considered.page';
import { SubsurfaceRiskManagementPrognosisPage } from '../pages/Engineering & Modeling/Subsurface/risk-management-prognosis.page';
import { GeosteeringPreJobPlanningPage } from '../pages/Engineering & Modeling/Subsurface/geosteering-pre-job-planning.page';
import { AdvancedProcessingInterpretationPage } from '../pages/Engineering & Modeling/Subsurface/advanced-processing-interpretation.page';
import { SubsurfaceAppendixPage } from '../pages/Engineering & Modeling/Subsurface/appendix.page';
import { OperationsSectionObjectivesAndKpisPage } from '../pages/Engineering & Modeling/Operations/section-objectives-and-kpis.page';
import { SurveyingProgramPage } from '../pages/Trajectory/surveying-program.page';
import { OperationsFilePanelsPage } from '../pages/Engineering & Modeling/Operations/operations-file-panels.page';
import { OperationsOptimumOperatingWindowPage } from '../pages/Engineering & Modeling/Operations/optimum-operating-window.page';
import { BridgingVerificationPage } from '../pages/Engineering & Modeling/Operations/bridging-verification.page';
import { SdlFilePanelsPage } from '../pages/Engineering & Modeling/SDL/sdl-file-panels.page';
import { FileRepositoryPage } from '../pages/Document Library/file-repository.page';
import { BasisOfDesignPage } from '../pages/Well Details/basis-of-design.page';
import { MeetingNotesPage } from '../pages/Well Details/meeting-notes.page';
import { WellTierRankSurveyPage } from '../pages/Well Details/well-tier-rank-survey.page';
import { WellObjectivesAndKpisPage } from '../pages/Planned Operations/well-objectives-and-kpis.page';
import { WellPrognosisAndSeismicTrajectoryPage } from '../pages/Planned Operations/well-prognosis-and-seismic-trajectory.page';
import { LogisticsPage } from '../pages/Planned Operations/logistics.page';
import { TimeVsDepthPage } from '../pages/Planned Operations/time-vs-depth.page';
import { BhaBuilderPage } from '../pages/Engineering & Modeling/BHA/BHA Builder/Hole-Sections.page';

type Fixtures = {
  loginPage: LoginPage;
  wellDetailsPage: WellDetailsPage;
  planVersionPage: PlanVersionPage;
  wellPlanPage: WellPlanConsiderationPage;
  targetsSizingPage: TargetsSizingPage;
  directionalPlotPage: DirectionalPlotPage;
  threeDPlotPage: ThreeDPlotPage;
  cfPlotPage: CfLadderTcPlotPage;
  ladderPlotPage: CfLadderTcPlotPage;
  tcPlotPage: CfLadderTcPlotPage;
  antiCollisionOverviewPage: AntiCollisionOverviewPage;
  riskAssessmentPage: RiskAssessmentPage;
  wellPlanningChecklistPage: WellPlanningChecklistPage;
  desVerificationChecklistPage: DesVerificationChecklistPage;
  offsetWellDetailsPage: OffsetWellDetailsPage;
  offsetWellRunDetailsPage: OffsetWellRunDetailsPage;
  ddrSummaryPage: DdrSummaryPage;
  noDrillingSurprisesPage: NoDrillingSurprisesPage;
  sectionObjectivesAndKpisPage: SectionObjectivesAndKpisPage;
  riskManagementPrognosisPage: RiskManagementPrognosisPage;
  lessonsLearnedPage: LessonsLearnedFromOffsetsPage;
  bestPracticePage: BestPracticeConsideredPage;
  bhaPage: BhaPage;
  bitHoleOpenerPage: BitHoleOpenerDetailsPage;
  optimumOperatingWindowPage: OptimumOperatingWindowPage;
  whipstockOverviewPage: WhipstockOverviewPage;
  whipstockMltPage: WhipstockMltChecklistPage;
  drillingEngineeringDesPage: DrillingEngineeringDesChecklistPage;
  appendixPage: AppendixPage;
  subsurfaceObjectivesPage: SubsurfaceSectionObjectivesAndKpisPage;
  subsurfaceWellTargetsPage: WellTargetsSubsurfaceSummaryPage;
  subsurfaceLessonsLearnedPage: SubsurfaceLessonsLearnedPage;
  subsurfaceBestPracticePage: SubsurfaceBestPracticePage;
  subsurfaceRiskPage: SubsurfaceRiskManagementPrognosisPage;
  subsurfaceGeosteeringPage: GeosteeringPreJobPlanningPage;
  subsurfaceAdvancedProcessingPage: AdvancedProcessingInterpretationPage;
  subsurfaceAppendixPage: SubsurfaceAppendixPage;
  operationsObjectivesPage: OperationsSectionObjectivesAndKpisPage;
  surveyingProgramPage: SurveyingProgramPage;
  operationsFilesPage: OperationsFilePanelsPage;
  operationsOptimumPage: OperationsOptimumOperatingWindowPage;
  operationsBridgingPage: BridgingVerificationPage;
  sdlFilesPage: SdlFilePanelsPage;
  fileRepositoryPage: FileRepositoryPage;
  basisOfDesignPage: BasisOfDesignPage;
  meetingNotesPage: MeetingNotesPage;
  wellTierRankSurveyPage: WellTierRankSurveyPage;
  wellObjectivesAndKpisPage: WellObjectivesAndKpisPage;
  wellPrognosisAndSeismicTrajectoryPage: WellPrognosisAndSeismicTrajectoryPage;
  logisticsPage: LogisticsPage;
  timeVsDepthPage: TimeVsDepthPage;
  bhaBuilderPage: BhaBuilderPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  wellDetailsPage: async ({ page }, use) => {
    await use(new WellDetailsPage(page));
  },
  planVersionPage: async ({ page }, use) => {
    await use(new PlanVersionPage(page));
  },
  wellPlanPage: async ({ page }, use) => {
    await use(new WellPlanConsiderationPage(page));
  },
  targetsSizingPage: async ({ page }, use) => {
    await use(new TargetsSizingPage(page));
  },
  directionalPlotPage: async ({ page }, use) => {
    await use(new DirectionalPlotPage(page));
  },
  threeDPlotPage: async ({ page }, use) => {
    await use(new ThreeDPlotPage(page));
  },
  cfPlotPage: async ({ page }, use) => {
    await use(new CfLadderTcPlotPage(page, 'CF Plot'));
  },
  ladderPlotPage: async ({ page }, use) => {
    await use(new CfLadderTcPlotPage(page, 'Ladder Plot'));
  },
  tcPlotPage: async ({ page }, use) => {
    await use(new CfLadderTcPlotPage(page, 'TC Plot'));
  },
  antiCollisionOverviewPage: async ({ page }, use) => {
    await use(new AntiCollisionOverviewPage(page));
  },
  riskAssessmentPage: async ({ page }, use) => {
    await use(new RiskAssessmentPage(page));
  },
  wellPlanningChecklistPage: async ({ page }, use) => {
    await use(new WellPlanningChecklistPage(page));
  },
  desVerificationChecklistPage: async ({ page }, use) => {
    await use(new DesVerificationChecklistPage(page));
  },
  offsetWellDetailsPage: async ({ page }, use) => {
    await use(new OffsetWellDetailsPage(page));
  },
  offsetWellRunDetailsPage: async ({ page }, use) => {
    await use(new OffsetWellRunDetailsPage(page));
  },
  ddrSummaryPage: async ({ page }, use) => {
    await use(new DdrSummaryPage(page));
  },
  noDrillingSurprisesPage: async ({ page }, use) => {
    await use(new NoDrillingSurprisesPage(page));
  },
  sectionObjectivesAndKpisPage: async ({ page }, use) => {
    await use(new SectionObjectivesAndKpisPage(page));
  },
  riskManagementPrognosisPage: async ({ page }, use) => {
    await use(new RiskManagementPrognosisPage(page));
  },
  lessonsLearnedPage: async ({ page }, use) => {
    await use(new LessonsLearnedFromOffsetsPage(page));
  },
  bestPracticePage: async ({ page }, use) => {
    await use(new BestPracticeConsideredPage(page));
  },
  bhaPage: async ({ page }, use) => {
    await use(new BhaPage(page));
  },
  bitHoleOpenerPage: async ({ page }, use) => {
    await use(new BitHoleOpenerDetailsPage(page));
  },
  optimumOperatingWindowPage: async ({ page }, use) => {
    await use(new OptimumOperatingWindowPage(page));
  },
  whipstockOverviewPage: async ({ page }, use) => {
    await use(new WhipstockOverviewPage(page));
  },
  whipstockMltPage: async ({ page }, use) => {
    await use(new WhipstockMltChecklistPage(page));
  },
  drillingEngineeringDesPage: async ({ page }, use) => {
    await use(new DrillingEngineeringDesChecklistPage(page));
  },
  appendixPage: async ({ page }, use) => {
    await use(new AppendixPage(page));
  },
  subsurfaceObjectivesPage: async ({ page }, use) => {
    await use(new SubsurfaceSectionObjectivesAndKpisPage(page));
  },
  subsurfaceWellTargetsPage: async ({ page }, use) => {
    await use(new WellTargetsSubsurfaceSummaryPage(page));
  },
  subsurfaceLessonsLearnedPage: async ({ page }, use) => {
    await use(new SubsurfaceLessonsLearnedPage(page));
  },
  subsurfaceBestPracticePage: async ({ page }, use) => {
    await use(new SubsurfaceBestPracticePage(page));
  },
  subsurfaceRiskPage: async ({ page }, use) => {
    await use(new SubsurfaceRiskManagementPrognosisPage(page));
  },
  subsurfaceGeosteeringPage: async ({ page }, use) => {
    await use(new GeosteeringPreJobPlanningPage(page));
  },
  subsurfaceAdvancedProcessingPage: async ({ page }, use) => {
    await use(new AdvancedProcessingInterpretationPage(page));
  },
  subsurfaceAppendixPage: async ({ page }, use) => {
    await use(new SubsurfaceAppendixPage(page));
  },
  operationsObjectivesPage: async ({ page }, use) => {
    await use(new OperationsSectionObjectivesAndKpisPage(page));
  },
  operationsBridgingPage: async ({ page }, use) => {
    await use(new BridgingVerificationPage(page));
  },
  sdlFilesPage: async ({ page }, use) => {
    await use(new SdlFilePanelsPage(page));
  },
  fileRepositoryPage: async ({ page }, use) => {
    await use(new FileRepositoryPage(page));
  },
  basisOfDesignPage: async ({ page }, use) => {
    await use(new BasisOfDesignPage(page));
  },
  meetingNotesPage: async ({ page }, use) => {
    await use(new MeetingNotesPage(page));
  },
  wellTierRankSurveyPage: async ({ page }, use) => {
    await use(new WellTierRankSurveyPage(page));
  },
  wellObjectivesAndKpisPage: async ({ page }, use) => {
    await use(new WellObjectivesAndKpisPage(page));
  },
  wellPrognosisAndSeismicTrajectoryPage: async ({ page }, use) => {
    await use(new WellPrognosisAndSeismicTrajectoryPage(page));
  },
  logisticsPage: async ({ page }, use) => {
    await use(new LogisticsPage(page));
  },
  timeVsDepthPage: async ({ page }, use) => {
    await use(new TimeVsDepthPage(page));
  },
  bhaBuilderPage: async ({ page }, use) => {
    await use(new BhaBuilderPage(page));
  },
  surveyingProgramPage: async ({ page }, use) => {
    await use(new SurveyingProgramPage(page));
  },
  operationsFilesPage: async ({ page }, use) => {
    await use(new OperationsFilePanelsPage(page));
  },
  operationsOptimumPage: async ({ page }, use) => {
    await use(new OperationsOptimumOperatingWindowPage(page));
  },
});

export { expect } from '@playwright/test';
