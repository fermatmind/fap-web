import { publicGuideCopy } from "@/lib/questionnaires/discPublicGuide";
import { SinsPortraits } from "@/components/questionnaires/SinsPortraits";
import { resultSearchMetadata } from "@/lib/seo/resultSearchPolicy";
import { publicReadingFamily, usesEditorialGuide } from "@/lib/questionnaires/editorialGuides";
import { EditorialGuide } from "./EditorialGuide";
import { liveArticles } from "@/lib/sevenSinsLocal/article";
import { languageLinks, withPeers } from "@/lib/sevenSinsLocal/alternates";
import { test as sinsTest } from "@/lib/sevenSinsLocal/registry";
import { QuizArticleLink } from "@/components/tests/QuizArticleLink";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { SevenSinsContextLink, SevenSinsExploreLink } from "./SevenSinsExploreLink";
import { getArchiveExperience } from "@/lib/entertainment/archiveExperience";
import { ArchiveReadingSnapshot } from "@/components/questionnaires/ArchiveQuestionnaireExperience";
import { isModeABatchFour } from "@/lib/entertainment/modeABatchFour";
import { isModeABatchThree } from "@/lib/entertainment/modeABatchThree";
import { isModeABatchTwo } from "@/lib/entertainment/modeABatchTwo";
import { PublicGuideShare } from "./PublicGuideShare";
import { canonicalUrl as publicGuideUrl } from "@/lib/site";
import { PatronusWitness } from "./PatronusWitness";
import { isPatronusConfigurationValid } from "@/lib/questionnaires/patronus";
import { entertainmentGuideProfile, entertainmentGuideStartLabel } from "@/lib/questionnaires/entertainmentGuideSeo";
import { sevenSinsGuideProfile } from "@/lib/questionnaires/sevenSinsGuideSeo";
import { BleachCharacterDirectory } from "./BleachCharacterDirectory";
import { SpaceMarineChapterGuideIntro } from "./SpaceMarineChapterGuideIntro";
import { MoonPhaseShareCard } from "./MoonPhaseShareCard";
import { moonPhaseImage, moonPhasePresentation, moonPhaseDiagramNote } from "@/lib/questionnaires/moonPhasePresentation";
import Image from "next/image";
import { BleachShareCard } from "./BleachShareCard";
import { bleachPresentation, bleachPortraitPath } from "@/lib/questionnaires/bleachPresentation";
import { MentalAgeClassicPage } from "./MentalAgeClassicPage";
import { PhilosopherPortrait } from "./PhilosopherPortrait";
import { PhilosopherShareCard } from "./PhilosopherShareCard";
import { FantasyPortrait, hasFantasyArtwork } from "./FantasyRoster";
import { QuizResultArtwork } from "./QuizResultArtwork";
import { prepareResultProfile } from "@/lib/questionnaires/result-content/readings";
import { RecognitionScoreComparisons } from "./RecognitionScoreComparisons";
import { QuestionnaireResultReading } from "./QuestionnaireResultReading";
import { ChiikawaPortrait } from "./ChiikawaPortrait";
import { EdgerunnersPortrait } from "./EdgerunnersPortrait";
import { DiscCitations } from "./DiscLandingEditorial";
import { isPss4ConfigurationValid } from "@/lib/questionnaires/pss4";
import { isUnfamiliar20ConfigurationValid } from "@/lib/questionnaires/unfamiliar20";
import { UnfamiliarGuidePage } from "./UnfamiliarPage";
import { isUncertaintyEase6ConfigurationValid } from "@/lib/questionnaires/uncertaintyEase6";
import { UncertaintyEaseGuidePage } from "./UncertaintyEasePage";
import { isDisconnection20ConfigurationValid } from "@/lib/questionnaires/disconnection20";
import { DisconnectionGuidePage } from "./DisconnectionPage";
import { isFeedbackWorth12ConfigurationValid } from "@/lib/questionnaires/feedbackWorth12";
import { FeedbackWorthGuidePage } from "./FeedbackWorthPage";
import { isSpatialContext4ConfigurationValid } from "@/lib/questionnaires/spatialContext4";
import { SpatialContextGuidePage } from "./SpatialContextPage";
import { isEmotionsConnections21ConfigurationValid } from "@/lib/questionnaires/emotionsConnections21";
import { EmotionsConnectionsGuidePage } from "./EmotionsConnectionsPage";
import { isFeelingsConnection8ConfigurationValid } from "@/lib/questionnaires/feelingsConnection8";
import { FeelingsConnectionGuidePage } from "./FeelingsConnectionPage";
import { isGenderExperiences16ConfigurationValid } from "@/lib/questionnaires/genderExperiences16";
import { GenderExperiencesGuidePage } from "./GenderExperiencesPage";
import { isCommunicationRoutines20ConfigurationValid } from "@/lib/questionnaires/communicationRoutines20";
import { CommunicationRoutinesGuidePage } from "./CommunicationRoutinesPage";
import { isEatingExperiences20ConfigurationValid } from "@/lib/questionnaires/eatingExperiences20";
import { EatingExperiencesGuidePage } from "./EatingExperiencesPage";
import { isCaregiverContext20ConfigurationValid } from "@/lib/questionnaires/caregiverContext20";
import { CaregiverContextGuidePage } from "./CaregiverContextPage";
import { isCareFeelings20ConfigurationValid } from "@/lib/questionnaires/careFeelings20";
import { CareFeelingsGuidePage } from "./CareFeelingsPage";
import { isNakshatra27ConfigurationValid } from "@/lib/questionnaires/nakshatra27";
import { Nakshatra27GuidePage } from "./Nakshatra27Page";
import { isWetonStory35ConfigurationValid } from "@/lib/questionnaires/wetonStory35";
import { isBpi21ConfigurationValid } from "@/lib/questionnaires/bpi21";
import { isSuddenFear20ConfigurationValid } from "@/lib/questionnaires/suddenFear20";
import { SuddenFearGuidePage } from "./SuddenFearPage";
import { isUnwantedActions20ConfigurationValid } from "@/lib/questionnaires/unwantedActions20";
import { UnwantedActionsGuidePage } from "./UnwantedActionsPage";
import { isFocusContext16ConfigurationValid } from "@/lib/questionnaires/focusContext16";
import { FocusContextGuidePage } from "./FocusContextPage";
import { isWrittenLanguage20ConfigurationValid } from "@/lib/questionnaires/writtenLanguage20";
import { WrittenLanguageGuidePage } from "./WrittenLanguagePage";
import { isNumberContext20ConfigurationValid } from "@/lib/questionnaires/numberContext20";
import { NumberContextGuidePage } from "./NumberContextPage";
import { isSocialContext20ConfigurationValid } from "@/lib/questionnaires/socialContext20";
import { SocialContextGuidePage } from "./SocialContextPage";
import { isEverydayWorry12ConfigurationValid } from "@/lib/questionnaires/everydayWorry12";
import { EverydayWorryGuidePage } from "./EverydayWorryPage";
import { isRecentMood12ConfigurationValid } from "@/lib/questionnaires/recentMood12";
import { RecentMoodGuidePage } from "./RecentMoodPage";
import { isMoodActivity16ConfigurationValid } from "@/lib/questionnaires/moodActivity16";
import { MoodActivityGuidePage } from "./MoodActivityPage";
import { isCycleContext16ConfigurationValid } from "@/lib/questionnaires/cycleContext16";
import { CycleContextGuidePage } from "./CycleContextPage";
import { isBirthContext16ConfigurationValid } from "@/lib/questionnaires/birthContext16";
import { BirthContextGuidePage } from "./BirthContextPage";
import { isSeasonContext16ConfigurationValid } from "@/lib/questionnaires/seasonContext16";
import { SeasonContextGuidePage } from "./SeasonContextPage";
import { isHealthWorry21ConfigurationValid } from "@/lib/questionnaires/healthWorry21";
import { HealthWorryGuidePage } from "./HealthWorryPage";
import { isSleepExperiences20ConfigurationValid } from "@/lib/questionnaires/sleepExperiences20";
import { SleepExperiencesGuidePage } from "./SleepExperiencesPage";
import { isBereavement16ConfigurationValid } from "@/lib/questionnaires/bereavement16";
import { BereavementGuidePage } from "./BereavementPage";
import { isDrinkingExperiences20ConfigurationValid } from "@/lib/questionnaires/drinkingExperiences20";
import { DrinkingExperiencesGuidePage } from "./DrinkingExperiencesPage";
import { isSupportReflection18ConfigurationValid } from "@/lib/questionnaires/supportReflection18";
import { SupportReflectionGuidePage } from "./SupportReflectionPage";
import { isConnectionCheckIn21ConfigurationValid } from "@/lib/questionnaires/connectionCheckIn21";
import { ConnectionCheckInGuidePage } from "./ConnectionCheckInPage";
import { isPressureActions12ConfigurationValid } from "@/lib/questionnaires/pressureActions12";
import { PressureActionsGuidePage } from "./PressureActionsPage";
import { isTraumaResponse20ConfigurationValid } from "@/lib/questionnaires/traumaResponse20";
import { TraumaResponseGuidePage } from "./TraumaResponsePage";
import { isDistributedWork24ConfigurationValid } from "@/lib/questionnaires/distributedWork24";
import { DistributedWorkGuidePage } from "./DistributedWorkPage";
import { isWrittenCoordinationConfigurationValid } from "@/lib/questionnaires/writtenCoordination";
import { WrittenCoordinationGuidePage } from "./WrittenCoordinationPage";
import { WorkTraitsContext } from "./WorkTraitsReport";
import { isWorkRole12ConfigurationValid } from "@/lib/questionnaires/workRole12";
import { WorkActivityContext } from "./WorkActivityInterestsReport";
import { isSbti31ConfigurationValid } from "@/lib/questionnaires/sbti31";
import { Sbti31GuidePage } from "./Sbti31Page";
import { isCritical30ConfigurationValid } from "@/lib/questionnaires/critical30";
import { Critical30GuidePage } from "./Critical30Page";
import { isReasoning18ConfigurationValid } from "@/lib/questionnaires/reasoning18";
import { Reasoning18GuidePage } from "./Reasoning18Page";
import { isMattering10ConfigurationValid } from "@/lib/questionnaires/mattering10";
import { Mattering10GuidePage } from "./Mattering10Page";
import { isTechnical30ConfigurationValid } from "@/lib/questionnaires/technical30";
import { Technical30GuidePage } from "./Technical30Page";
import { CognitiveFunctionsGuidePage, isCognitiveFunctionsPageAvailable } from "./CognitiveFunctionsPage";
import { isDvmsq18ConfigurationValid } from "@/lib/questionnaires/dvmsq18";
import { Dvmsq18GuidePage } from "./Dvmsq18Page";
import { isSynes15ConfigurationValid } from "@/lib/questionnaires/synes15";
import { Synes15GuidePage } from "./Synes15Page";
import { isAfqt32ConfigurationValid } from "@/lib/questionnaires/afqt32";
import { Afqt32GuidePage } from "./Afqt32Page";
import { isAnger20ConfigurationValid } from "@/lib/questionnaires/anger20";
import { Anger20GuidePage } from "./Anger20Page";
import { isSens16ConfigurationValid } from "@/lib/questionnaires/sens16";
import { Sens16GuidePage } from "./Sens16Page";
import { isImagery12ConfigurationValid } from "@/lib/questionnaires/imagery12";
import { Imagery12GuidePage } from "./Imagery12Page";
import { isImposter20ConfigurationValid } from "@/lib/questionnaires/imposter20";
import { Imposter20GuidePage } from "./Imposter20Page";
import { isCatQ25ConfigurationValid } from "@/lib/questionnaires/catq25";
import { CatQ25GuidePage } from "./CatQ25Page";
import { isMostLeastConfigurationValid } from "@/lib/questionnaires/mostLeast";
import { MostLeastGuidePage } from "./MostLeastPage";
import { isLoveType16ConfigurationValid } from "@/lib/questionnaires/loveType16";
import { isFds32ConfigurationValid } from "@/lib/questionnaires/fds32";
import { QuestionnaireFds32Attribution } from "./QuestionnaireFds32Attribution";
import { mentalGuideDescription } from "./mental122/metadata";
import { isMentalAgeConfigurationValid } from "@/lib/questionnaires/mentalAge";
import { isMiniOrientationConfigurationValid } from "@/lib/questionnaires/miniOrientation";
import { isStressReflection4ConfigurationValid } from "@/lib/questionnaires/stressReflection4";
import { isMiniConflictConfigurationValid } from "@/lib/questionnaires/miniConflict";
import { isFourAxesConfigurationValid } from "@/lib/questionnaires/fourAxes";
import { isMiniVirtuesConfigurationValid } from "@/lib/questionnaires/miniVirtues";
import { isEuphoriaConfigurationValid } from "@/lib/questionnaires/euphoria";
import { isMiniShadowConfigurationValid } from "@/lib/questionnaires/miniShadow";
import { isPreparationActions20ConfigurationValid } from "@/lib/questionnaires/preparationActions20";
import { isMiniCopingConfigurationValid } from "@/lib/questionnaires/miniCoping";
import { isMiniHabitConfigurationValid } from "@/lib/questionnaires/miniHabit";
import { isMiniIntimacyConfigurationValid } from "@/lib/questionnaires/miniIntimacy";
import { isNatalChartConfigurationValid } from "@/lib/questionnaires/natalChart";
import { NatalChartGuidePage } from "./NatalChartPage";
import { isNineStarYearConfigurationValid } from "@/lib/questionnaires/nineStarYear";
import { NineStarYearGuidePage } from "./NineStarYearPage";
import { isMiniBreakupConfigurationValid } from "@/lib/questionnaires/miniBreakup";
import { isHoldingBack35ConfigurationValid } from "@/lib/questionnaires/holdingBack35";
import { isFscrs22ConfigurationValid } from "@/lib/questionnaires/fscrs22";
import { QuestionnaireFscrs22Attribution, QuestionnaireFscrs22Support } from "./QuestionnaireFscrs22Attribution";
import { isParentingPracticesConfigurationValid } from "@/lib/questionnaires/parentingPractices";
import { isSpq92ConfigurationValid } from "@/lib/questionnaires/spq92";
import { isAdexi14ConfigurationValid } from "@/lib/questionnaires/adexi14";
import { isMiniFrictionConfigurationValid } from "@/lib/questionnaires/miniFriction";
import { isCtl41ConfigurationValid } from "@/lib/questionnaires/ctl41";
import { QuestionnaireCtl41Attribution } from "./QuestionnaireCtl41Attribution";
import { isPtq15ConfigurationValid } from "@/lib/questionnaires/ptq15";
import { isInteractionPairsConfigurationValid } from "@/lib/questionnaires/interactionPairs";
import { isSkillsEvidenceConfigurationValid } from "@/lib/questionnaires/skillsEvidence";
import { isBirthNumberConfigurationValid } from "@/lib/questionnaires/birthNumber";
import { isTipi10ConfigurationValid } from "@/lib/questionnaires/tipi10";
import { isSd4ConfigurationValid } from "@/lib/questionnaires/sd4";
import { QuestionnaireSd4Attribution } from "./QuestionnaireSd4Attribution";
import { Tipi10Attribution } from "./Tipi10Attribution";
import { isSapsConfigurationValid } from "@/lib/questionnaires/saps";
import { QuestionnaireSapsAttribution } from "./QuestionnaireSapsAttribution";
import { isScs26ConfigurationValid } from "@/lib/questionnaires/scs26";
import { isCbiConfigurationValid } from "@/lib/questionnaires/cbi";
import { isRosenbergConfigurationValid } from "@/lib/questionnaires/rosenberg";
import { isPoliticalCoordinatesConfigurationValid } from "@/lib/questionnaires/politicalCoordinates";
import { isDataEntryConfigurationValid } from "@/lib/questionnaires/dataEntry";
import { isSecsConfigurationValid } from "@/lib/questionnaires/secs";
import { isPairedDimensionsConfigurationValid } from "@/lib/questionnaires/pairedDimensions";
import { isTypingConfigurationValid } from "@/lib/questionnaires/typing";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { QuestionnaireCharacterSource } from "./QuestionnaireCharacterSource";
import { QuestionnairePpsAttribution } from "./QuestionnairePpsAttribution";
import { QuestionnaireMfq2Attribution } from "./QuestionnaireMfq2Attribution";
import { QuestionnaireCbiAttribution } from "./QuestionnaireCbiAttribution";
import { isTenKeyConfigurationValid } from "@/lib/questionnaires/tenKey";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";
import { questionnaireGuidePath, questionnairePath } from "@/lib/questionnaires/paths";
import { resolveLocale } from "@/lib/i18n/getDict";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo/generateSchema";

import { BirthNumberGuidePage } from "./BirthNumberPage";

type Props = { params: Promise<{ locale: string; slug: string; profile: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: input, slug, profile: id } = await params, locale = resolveLocale(input);
  const quiz = await loadQuestionnaire(slug);
  if (quiz?.kind === "patronus20" && !isPatronusConfigurationValid(quiz)) return { title: "Guardian quiz unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "sudden-fear20" && !isSuddenFear20ConfigurationValid(quiz)) return { title: "Sudden-fear reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "nakshatra27" && !isNakshatra27ConfigurationValid(quiz)) return { title: "Birth-star reference unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "unwanted-actions20" && !isUnwantedActions20ConfigurationValid(quiz)) return { title: "Thoughts-and-actions reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "caregiver-context20" && !isCaregiverContext20ConfigurationValid(quiz)) return { title: "Caregiver reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "communication-routines20" && !isCommunicationRoutines20ConfigurationValid(quiz)) return { title: "Context reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "feelings-connection8" && !isFeelingsConnection8ConfigurationValid(quiz)) return { title: "Feelings reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "spatial-context4" && !isSpatialContext4ConfigurationValid(quiz)) return { title: "Spatial reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "care-feelings20" && !isCareFeelings20ConfigurationValid(quiz)) return { title: "Care reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "disconnection20" && !isDisconnection20ConfigurationValid(quiz)) return { title: "Experience reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "unfamiliar20" && !isUnfamiliar20ConfigurationValid(quiz)) return { title: "Experience reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "focus-context16" && !isFocusContext16ConfigurationValid(quiz)) return { title: "Daily-context reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "written-language20" && !isWrittenLanguage20ConfigurationValid(quiz)) return { title: "Written-language reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "number-context20" && !isNumberContext20ConfigurationValid(quiz)) return { title: "Written-language reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "social-context20" && !isSocialContext20ConfigurationValid(quiz)) return { title: "Social-context reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "worry-observations12" && !isEverydayWorry12ConfigurationValid(quiz)) return { title: "Everyday-worry reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mood-observations12" && !isRecentMood12ConfigurationValid(quiz)) return { title: "Recent-mood reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mood-activity16" && !isMoodActivity16ConfigurationValid(quiz)) return { title: "Mood-activity reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "cycle-context16" && !isCycleContext16ConfigurationValid(quiz)) return { title: "Cycle-context reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "birth-context16" && !isBirthContext16ConfigurationValid(quiz)) return { title: "Birth-context reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "season-context16" && !isSeasonContext16ConfigurationValid(quiz)) return { title: "Season-context reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "health-worries21" && !isHealthWorry21ConfigurationValid(quiz)) return { title: "Health-worry reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "sleep-experiences20" && !isSleepExperiences20ConfigurationValid(quiz)) return { title: "Sleep reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "bereavement16" && !isBereavement16ConfigurationValid(quiz)) return { title: "Bereavement reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "weton-story35" && !isWetonStory35ConfigurationValid(quiz)) return { title: "Weton story unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "bpi21" && !isBpi21ConfigurationValid(quiz)) return { title: "BPI-21 unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "eating-experiences20" && !isEatingExperiences20ConfigurationValid(quiz)) return { title: "Eating reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "gender-experiences16" && !isGenderExperiences16ConfigurationValid(quiz)) return { title: "Gender reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "emotions-connections21" && !isEmotionsConnections21ConfigurationValid(quiz)) return { title: "Emotions reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "feedback-worth12" && !isFeedbackWorth12ConfigurationValid(quiz)) return { title: "Feedback reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "uncertainty-ease6" && !isUncertaintyEase6ConfigurationValid(quiz)) return { title: "Uncertainty reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "drinking-experiences20" && !isDrinkingExperiences20ConfigurationValid(quiz)) return { title: "Drinking reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "support-reflection18" && !isSupportReflection18ConfigurationValid(quiz)) return { title: "Support reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "connection-checkin21" && !isConnectionCheckIn21ConfigurationValid(quiz)) return { title: "Connection reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "pressure-actions12" && !isPressureActions12ConfigurationValid(quiz)) return { title: "Action reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "trauma-response20" && !isTraumaResponse20ConfigurationValid(quiz)) return { title: "Observation reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "distributed-work24" && !isDistributedWork24ConfigurationValid(quiz)) return { title: "Coordination reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "written-coordination" && !isWrittenCoordinationConfigurationValid(quiz)) return { title: "Written practice unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "sbti31" && !isSbti31ConfigurationValid(quiz)) return { title: "SBTI edition unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mattering10" && !isMattering10ConfigurationValid(quiz)) return { title: "Mattering unavailable", robots: { index: false, follow: false } };
  if (quiz?.slug === "cognitive-functions-test" && !isCognitiveFunctionsPageAvailable(quiz)) return { title: "Edition unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "dvmsq18" && !isDvmsq18ConfigurationValid(quiz)) return { title: "DVMSQ unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "synes15" && !isSynes15ConfigurationValid(quiz)) return { title: "Experience checklist unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "reasoning18" && !isReasoning18ConfigurationValid(quiz)) return { title: "Practice unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "critical30" && !isCritical30ConfigurationValid(quiz)) return { title: "Practice unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "technical30" && !isTechnical30ConfigurationValid(quiz)) return { title: "Practice unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "afqt32" && !isAfqt32ConfigurationValid(quiz)) return { title: "Practice unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "anger20" && !isAnger20ConfigurationValid(quiz)) return { title: "Anger reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "sens16" && !isSens16ConfigurationValid(quiz)) return { title: "Sensory reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "imagery12" && !isImagery12ConfigurationValid(quiz)) return { title: "Imagery guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "imposter20" && !isImposter20ConfigurationValid(quiz)) return { title: "Reflection unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "catq25" && !isCatQ25ConfigurationValid(quiz)) return { title: "CAT-Q unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "most-least" && !isMostLeastConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "love-type16" && !isLoveType16ConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (((quiz?.kind === "mini-virtues" || quiz?.slug === "seven-sins-virtues-test") && !isMiniVirtuesConfigurationValid(quiz)) || (quiz?.slug === "euphoria-character-quiz" && !isEuphoriaConfigurationValid(quiz))) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "natal-chart" && !isNatalChartConfigurationValid(quiz)) return { title: "Chart guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "nine-star-year" && !isNineStarYearConfigurationValid(quiz)) return { title: "Cultural guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "birth-number" && !isBirthNumberConfigurationValid(quiz)) return { title: "Symbolic guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mini-orientation" && !isMiniOrientationConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mini-conflict" && !isMiniConflictConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mini-habit" && !isMiniHabitConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mini-intimacy" && !isMiniIntimacyConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "fds32" && !isFds32ConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mental-age" && !isMentalAgeConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mini-coping" && !isMiniCopingConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mini-breakup" && !isMiniBreakupConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "pss4" && !isPss4ConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "stress-reflection4" && !isStressReflection4ConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "four-axes" && !isFourAxesConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "mini-shadow" && !isMiniShadowConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "preparation-actions20" && !isPreparationActions20ConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "holding-back35" && !isHoldingBack35ConfigurationValid(quiz)) return { title: "Guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "fscrs22" && !isFscrs22ConfigurationValid(quiz)) return { title: "Explanation unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "parenting-practices" && !isParentingPracticesConfigurationValid(quiz)) return { title: "Result guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "spq92" && !isSpq92ConfigurationValid(quiz)) return { title: "Result guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "adexi14" && !isAdexi14ConfigurationValid(quiz)) return { title: "Result guide unavailable", robots: { index: false, follow: false } };
  if (quiz?.kind === "ptq15" && !isPtq15ConfigurationValid(quiz)) return { title: "Result guide unavailable", robots: { index: false, follow: false } };
  const profile = quiz && ((quiz.kind === "mini-friction" && !isMiniFrictionConfigurationValid(quiz)) || (quiz.kind === "ctl41" && !isCtl41ConfigurationValid(quiz)) || (quiz.kind === "interaction-pairs" && !isInteractionPairsConfigurationValid(quiz)) || (quiz.kind === "work-role12" && !isWorkRole12ConfigurationValid(quiz)) || (quiz.kind === "skills-evidence" && !isSkillsEvidenceConfigurationValid(quiz))) ? undefined : quiz?.profiles.find(p => p.id === id);
  if (!quiz || !profile || (quiz.slug === "dark-tetrad-sd4" && !isSd4ConfigurationValid(quiz)) || (quiz.kind === "tipi10" && !isTipi10ConfigurationValid(quiz)) || (quiz.kind === "saps" && !isSapsConfigurationValid(quiz)) || (quiz.kind === "scs26" && !isScs26ConfigurationValid(quiz)) || (quiz.kind === "cbi" && !isCbiConfigurationValid(quiz)) || (quiz.kind === "rosenberg" && !isRosenbergConfigurationValid(quiz)) || (quiz.kind === "political-coordinates" && !isPoliticalCoordinatesConfigurationValid(quiz)) || (quiz.kind === "data-entry" && !isDataEntryConfigurationValid(quiz)) || (quiz.kind === "secs" && !isSecsConfigurationValid(quiz)) || (quiz.kind === "paired-dimensions" && !isPairedDimensionsConfigurationValid(quiz)) || (quiz.kind === "typing" && !isTypingConfigurationValid(quiz)) || (quiz.kind === "ten-key" && !isTenKeyConfigurationValid(quiz))) return { title: "Result guide unavailable", robots: { index: false, follow: false } };
  const guideCopy = publicGuideCopy(slug, locale, id);
  const originalPublic = quiz.kind === "nakshatra27" ? prepareResultProfile(quiz.slug, profile) : entertainmentGuideProfile(slug, locale, sevenSinsGuideProfile(slug, locale, profile));
  const publicProfile = guideCopy ? { ...originalPublic, summary: {...originalPublic.summary, [locale]:guideCopy.summary},
    seo: originalPublic.seo ? {...originalPublic.seo, description:{...originalPublic.seo.description,[locale]:guideCopy.summary}} : undefined } : originalPublic;
  const metadata = buildPageMetadata({ locale, pathname: questionnaireGuidePath(locale, slug, id), title: publicProfile.seo?.title[locale] ?? `${publicProfile.title[locale]} · ${quiz.title[locale]}`, description: quiz.kind === "mental-age" ? mentalGuideDescription[locale] : publicProfile.seo?.description[locale] ?? publicProfile.summary[locale], imagePath: `/og/fun/${slug}?locale=${locale}&portrait=${id}&v=${quiz.version}${slug === "moon-phase" ? "-phases" : slug === "bleach" ? "-portraits" : slug === "space-marine-chapter" ? "-studio" : slug === "philosopher-personality-test" ? "-portraits2" : (slug === "chiikawa" || slug === "aura-color" || slug === "adult-age-preferences") ? "-art" : ""}`, alternatesByLocale: { en: questionnaireGuidePath("en", slug, id), zh: questionnaireGuidePath("zh", slug, id), xDefault: questionnaireGuidePath("en", slug, id) } });
  return slug==="seven-sins-virtues-test"?withPeers(metadata,sinsTest+"/results/"+id, await liveArticles()):resultSearchMetadata(questionnaireGuidePath(locale, slug, id), metadata);
}
export default async function QuestionnaireResultGuide({ params }: Props) {
  const { locale: input, slug, profile: id } = await params, locale = resolveLocale(input), zh = locale === "zh";
  const quiz = await loadQuestionnaire(slug);
  if (quiz?.kind === "patronus20" && !isPatronusConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "mental-age") { if (!isMentalAgeConfigurationValid(quiz) || !quiz.profiles.some(p => p.id === id)) notFound(); return <MentalAgeClassicPage quiz={quiz} locale={locale} guide />; }
  if (quiz?.kind === "sudden-fear20") {
    if (!isSuddenFear20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <SuddenFearGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "nakshatra27") {
    if (!isNakshatra27ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Nakshatra27GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "unwanted-actions20") {
    if (!isUnwantedActions20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <UnwantedActionsGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "caregiver-context20") {
    if (!isCaregiverContext20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <CaregiverContextGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "communication-routines20") {
    if (!isCommunicationRoutines20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <CommunicationRoutinesGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "feelings-connection8") {
    if (!isFeelingsConnection8ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <FeelingsConnectionGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "spatial-context4") {
    if (!isSpatialContext4ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <SpatialContextGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "care-feelings20") {
    if (!isCareFeelings20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <CareFeelingsGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "disconnection20") {
    if (!isDisconnection20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <DisconnectionGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "unfamiliar20") {
    if (!isUnfamiliar20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <UnfamiliarGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "focus-context16") {
    if (!isFocusContext16ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <FocusContextGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "written-language20") {
    if (!isWrittenLanguage20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <WrittenLanguageGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "number-context20") {
    if (!isNumberContext20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <NumberContextGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "social-context20") {
    if (!isSocialContext20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <SocialContextGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "worry-observations12") {
    if (!isEverydayWorry12ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <EverydayWorryGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "mood-observations12") {
    if (!isRecentMood12ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <RecentMoodGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "mood-activity16") {
    if (!isMoodActivity16ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <MoodActivityGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "cycle-context16") {
    if (!isCycleContext16ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <CycleContextGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "birth-context16") {
    if (!isBirthContext16ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <BirthContextGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "season-context16") {
    if (!isSeasonContext16ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <SeasonContextGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "health-worries21") {
    if (!isHealthWorry21ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <HealthWorryGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "sleep-experiences20") {
    if (!isSleepExperiences20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <SleepExperiencesGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "bereavement16") {
    if (!isBereavement16ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <BereavementGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "weton-story35" && !isWetonStory35ConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "bpi21" && !isBpi21ConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "eating-experiences20") {
    if (!isEatingExperiences20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <EatingExperiencesGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "gender-experiences16") {
    if (!isGenderExperiences16ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <GenderExperiencesGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "emotions-connections21") {
    if (!isEmotionsConnections21ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <EmotionsConnectionsGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "feedback-worth12") {
    if (!isFeedbackWorth12ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <FeedbackWorthGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "uncertainty-ease6") {
    if (!isUncertaintyEase6ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <UncertaintyEaseGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "drinking-experiences20") {
    if (!isDrinkingExperiences20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <DrinkingExperiencesGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "support-reflection18") {
    if (!isSupportReflection18ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <SupportReflectionGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "connection-checkin21") {
    if (!isConnectionCheckIn21ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <ConnectionCheckInGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "pressure-actions12") {
    if (!isPressureActions12ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <PressureActionsGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "trauma-response20") {
    if (!isTraumaResponse20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <TraumaResponseGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "distributed-work24") {
    if (!isDistributedWork24ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <DistributedWorkGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "written-coordination") {
    if (!isWrittenCoordinationConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <WrittenCoordinationGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "sbti31") {
    if (!isSbti31ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Sbti31GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "mattering10") {
    if (!isMattering10ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Mattering10GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.slug === "cognitive-functions-test") {
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <CognitiveFunctionsGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }

  if (quiz?.kind === "dvmsq18") {
    if (!isDvmsq18ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Dvmsq18GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "synes15") {
    if (!isSynes15ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Synes15GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "reasoning18") {
    if (!isReasoning18ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Reasoning18GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "critical30") {
    if (!isCritical30ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Critical30GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "technical30") {
    if (!isTechnical30ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Technical30GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "afqt32") {
    if (!isAfqt32ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Afqt32GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "anger20") {
    if (!isAnger20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Anger20GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "sens16") {
    if (!isSens16ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Sens16GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "imagery12") {
    if (!isImagery12ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Imagery12GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "imposter20") {
    if (!isImposter20ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <Imposter20GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "catq25") {
    if (!isCatQ25ConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <CatQ25GuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "most-least") {
    if (!isMostLeastConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(p => p.id === id);
    if (!profile) notFound();
    return <MostLeastGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "love-type16" && !isLoveType16ConfigurationValid(quiz)) notFound();
  if (((quiz?.kind === "mini-virtues" || quiz?.slug === "seven-sins-virtues-test") && !isMiniVirtuesConfigurationValid(quiz)) || (quiz?.slug === "euphoria-character-quiz" && !isEuphoriaConfigurationValid(quiz))) notFound();
  if (quiz?.kind === "nine-star-year") {
    if (!isNineStarYearConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(item => item.id === id);
    if (!profile) notFound();
    return <NineStarYearGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "natal-chart") {
    if (!isNatalChartConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(item => item.id === id);
    if (!profile) notFound();
    return <NatalChartGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "birth-number") {
    if (!isBirthNumberConfigurationValid(quiz)) notFound();
    const profile = quiz.profiles.find(item => item.id === id);
    if (!profile) notFound();
    return <BirthNumberGuidePage quiz={quiz} profile={profile} locale={locale} />;
  }
  if (quiz?.kind === "mini-orientation" && !isMiniOrientationConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "mini-conflict" && !isMiniConflictConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "mini-habit" && !isMiniHabitConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "mini-intimacy" && !isMiniIntimacyConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "fds32" && !isFds32ConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "mini-coping" && !isMiniCopingConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "mini-breakup" && !isMiniBreakupConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "pss4" && !isPss4ConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "stress-reflection4" && !isStressReflection4ConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "four-axes" && !isFourAxesConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "mini-shadow" && !isMiniShadowConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "preparation-actions20" && !isPreparationActions20ConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "holding-back35" && !isHoldingBack35ConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "fscrs22" && !isFscrs22ConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "parenting-practices" && !isParentingPracticesConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "spq92" && !isSpq92ConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "adexi14" && !isAdexi14ConfigurationValid(quiz)) notFound();
  if (quiz?.kind === "ptq15" && !isPtq15ConfigurationValid(quiz)) notFound();
  const profile = quiz && ((quiz.kind === "mini-friction" && !isMiniFrictionConfigurationValid(quiz)) || (quiz.kind === "ctl41" && !isCtl41ConfigurationValid(quiz)) || (quiz.kind === "interaction-pairs" && !isInteractionPairsConfigurationValid(quiz)) || (quiz.kind === "work-role12" && !isWorkRole12ConfigurationValid(quiz)) || (quiz.kind === "skills-evidence" && !isSkillsEvidenceConfigurationValid(quiz))) ? undefined : quiz?.profiles.find(p => p.id === id);
  if (!quiz || !profile || (quiz.slug === "dark-tetrad-sd4" && !isSd4ConfigurationValid(quiz)) || (quiz.kind === "tipi10" && !isTipi10ConfigurationValid(quiz)) || (quiz.kind === "saps" && !isSapsConfigurationValid(quiz)) || (quiz.kind === "scs26" && !isScs26ConfigurationValid(quiz)) || (quiz.kind === "cbi" && !isCbiConfigurationValid(quiz)) || (quiz.kind === "rosenberg" && !isRosenbergConfigurationValid(quiz)) || (quiz.kind === "political-coordinates" && !isPoliticalCoordinatesConfigurationValid(quiz)) || (quiz.kind === "data-entry" && !isDataEntryConfigurationValid(quiz)) || (quiz.kind === "secs" && !isSecsConfigurationValid(quiz)) || (quiz.kind === "paired-dimensions" && !isPairedDimensionsConfigurationValid(quiz)) || (quiz.kind === "typing" && !isTypingConfigurationValid(quiz)) || (quiz.kind === "ten-key" && !isTenKeyConfigurationValid(quiz))) notFound();
  const path = questionnaireGuidePath(locale, slug, id), entry = slug === "disc" ? `/${locale}${DISC_LANDING_PATH}` : questionnairePath(locale, slug);
  const baseReading = prepareResultProfile(quiz.slug, profile);
  const openingSinsAnchor = locale === "en" && slug === "seven-sins-virtues-test"
    ? id === "comparison-reading" ? "see how envy and kindness score in the full quiz"
      : id === "recognition-reading" ? "check your pride and humility scores in the full test" : undefined
    : undefined;
  const sectionLink = locale === "en"
    ? slug === "hexaco" && id === "honesty-humility"
      ? { sectionId: "next-step", label: "reflect on credit and humility with the seven-sins-and-virtues quiz" }
      : slug === "character-strengths" && id === "humility"
        ? { sectionId: "meaning", label: "look at humility and pride together in the seven sins and virtues quiz" }
        : slug === "character-strengths" && id === "kindness"
          ? { sectionId: "meaning", label: "see how kindness and comparison can coexist in the quiz" }
          : undefined
    : undefined;
  const guideCopy = publicGuideCopy(slug, locale, id);
  const readingProfile = guideCopy && baseReading.resultReading ? {...baseReading,
    scoreReading: {...baseReading.scoreReading, [locale]: guideCopy.score},
    summary: guideCopy.context ? {...baseReading.summary, [locale]: guideCopy.context} : baseReading.summary,
    resultReading: {...baseReading.resultReading,
    references: [...(baseReading.resultReading.references ?? []),
      {title:{zh:"Inskru 课堂图例",en:"Inskru classroom example"},url:"https://inskru.com/idea/-Mo92H9lGEhATD1OwjvT/"},
      {title:{zh:"JobCannon 动物描述（独立 12 题）",en:"JobCannon descriptions (separate 12-item quiz)"},url:"https://jobcannon.io/tests/thai-four-animals"}]
  }} : baseReading;
  const originalPublic = entertainmentGuideProfile(slug, locale, sevenSinsGuideProfile(slug, locale, profile));
  const publicProfile = guideCopy ? { ...originalPublic, summary: {...originalPublic.summary, [locale]:guideCopy.summary},
    seo: originalPublic.seo ? {...originalPublic.seo, description:{...originalPublic.seo.description,[locale]:guideCopy.summary}} : undefined } : originalPublic;
  const editorial = usesEditorialGuide(input, slug, id);
  const schema = <>
    <JsonLd id="questionnaire-guide-breadcrumb" data={buildBreadcrumbJsonLd([{ name: "FermatMind", path: `/${locale}` }, { name: zh ? "全部测试" : "All tests", path: `/${locale}/tests` }, { name: quiz.title[locale], path: entry }, { name: publicProfile.title[locale], path }])} />
    <JsonLd id="questionnaire-guide-page" data={buildWebPageJsonLd({ path, title: publicProfile.title[locale], description: publicProfile.summary[locale], locale })} />
  </>;
  const guideLabel = quiz.kind === "mini-orientation" ? (zh ? "非分类自我观察 · 完整公开指南" : "Non-classifying reflection · Complete public guide") : quiz.kind === "mini-conflict" ? (zh ? "本人行为观察 · 完整公开指南" : "Self-reported behavior · Complete public guide") : quiz.kind === "mini-virtues" ? (zh ? "七组独立观察 · 全文免费" : "Seven separate observations · Full guides free") : quiz.slug === "euphoria-character-quiz" ? (zh ? "非官方同人编辑 · 第一、二季" : "Unofficial fan edition · Seasons 1–2") : quiz.kind === "pss4" ? (zh ? "PSS-4原始总分 · 完整公开指南" : "PSS-4 raw total · Complete public guide") : quiz.kind === "stress-reflection4" ? (zh ? "原创月度压力回看 · 完整公开指南" : "Original monthly stress reflection · Complete public guide") : quiz.kind === "four-axes" ? (zh ? "原创四轴 · 完整公开指南" : "Original four axes · Complete public guide") : quiz.kind === "mini-shadow" ? (zh ? "近三个月反应观察 · 完整公开指南" : "Recent response observations · Complete public guide") : quiz.kind === "preparation-actions20" ? (zh ? "原创准备行动 · 完整公开指南" : "Original preparation actions · Complete public guide") : quiz.kind === "mini-coping" ? (zh ? "日常应对选择 · 完整公开指南" : "Everyday coping choices · Complete public guide") : quiz.kind === "mini-habit" ? (zh ? "日常习惯观察 · 完整公开指南" : "Everyday habit reflection · Complete public guide") : quiz.kind === "mini-intimacy" ? (zh ? "成年人互动偏好 · 完整公开指南" : "Adult interaction preferences · Complete public guide") : quiz.kind === "mini-breakup" ? (zh ? "原创关系复盘 · 完整公开指南" : "Original breakup reflection · Complete public guide") : quiz.kind === "holding-back35" ? (zh ? "原创日常观察 · 完整公开指南" : "Original everyday reflection · Complete public guide") : quiz.kind === "fscrs22" ? (zh ? "FSCRS 22 网页工作版 · 完整公开解释" : "FSCRS 22 working web edition · Complete public explanation") : quiz.kind === "mini-friction" ? (zh ? "完整互动读法" : "Full interaction guide") : quiz.kind === "ctl41" ? (zh ? "CTL-I源领域公开读法" : "CTL-I public source-domain guide") : quiz.kind === "parenting-practices" ? (zh ? "养育风格完整通用指南" : "Complete general parenting-style guide") : quiz.kind === "spq92" ? (zh ? "SPQ公开分数读法" : "SPQ public score guide") : quiz.kind === "adexi14" ? (zh ? "ADEXI公开分数读法" : "ADEXI public score guide") : quiz.kind === "ptq15" ? (zh ? "PTQ15原文与工作译文 · 公开分数读法" : "PTQ 15 original text and working translation · Public score guide") : quiz.slug === "dark-tetrad-sd4" ? (zh ? "SD4发表版28题 · 四项独立均值" : "Published SD4 28 · Four separate means") : quiz.kind === "tipi10" ? (zh ? "TIPI英文原十题 · 费马工作中译" : "Original TIPI ten English items · Working Chinese translation") : quiz.kind === "saps" ? (zh ? "SAPS源八题 · 工作中译" : "SAPS eight-item source edition") : quiz.kind === "scs26" ? (zh ? "SCS公开分数读法" : "SCS public score guide") : quiz.kind === "cbi" ? (zh ? "CBI公开完整读法" : "CBI public full guide") : quiz.kind === "rosenberg" ? (zh ? "RSES公开分数读法" : "RSES public score guide") : (quiz.kind === "data-entry" || quiz.kind === "ten-key" || quiz.kind === "typing") ? (zh ? "公开练习复习指南" : "Public practice revision guide") : (zh ? "公开结果说明" : "Public result explanation");
  const context = <>
    <nav aria-label={zh ? "面包屑" : "Breadcrumb"} className="mb-6 text-sm"><Link prefetch={false} className="underline" href={entry}>{quiz.title[locale]}</Link></nav>
    <p className="text-sm font-semibold text-violet-800">{guideLabel}</p>
  </>;
  const related = <>
    {slug !== "bleach" && quiz.kind !== "rosenberg" && quiz.kind !== "spq92" && <section
      className={editorial ? "fm-article-related" : "my-8"}
      aria-labelledby="other-questionnaire-results"
    >
      <h2 id="other-questionnaire-results" className={editorial ? undefined : "text-2xl font-semibold"}>{quiz.kind === "mini-orientation" ? (zh ? "阅读其他观察主题的完整指南" : "Read the other complete reflection-topic guides") : quiz.kind === "preparation-actions20" ? (zh ? "阅读其他四组准备行动的完整指南" : "Read the other four complete preparation guides") : quiz.kind === "holding-back35" ? (zh ? "阅读其他六个主题的完整指南" : "Read the other six complete topic guides") : quiz.kind === "fscrs22" ? (zh ? "阅读其他两个部分的完整解释" : "Read the other two parts in full") : quiz.kind === "tipi10" ? (zh ? "阅读其他四维的完整指南" : "Read the other four full domain guides") : quiz.kind === "saps" ? (zh ? "阅读另一维度的完整指南" : "Read the other dimension’s complete guide") : quiz.kind === "scs26" ? (zh ? "其他部分与整体的完整读法" : "Full readings for the other components and overall mean") : (quiz.kind === "data-entry" || quiz.kind === "ten-key" || quiz.kind === "typing") ? (zh ? "其他模式的完整复习指南" : "Full revision guides for other modes") : (zh ? "比较其他结果" : "Compare other results")}</h2>
      <ul className={editorial ? undefined : "mt-4 space-y-2"}>
        {quiz.profiles.filter(p => p.id !== id).map(other => {
          const title = sevenSinsGuideProfile(slug, locale, other).title[locale];
          return <li key={other.id}>
            <Link prefetch={false} className={editorial ? undefined : "inline-block min-h-11 py-2 underline"}
              href={questionnaireGuidePath(locale, slug, other.id)}>
              {editorial ? <span className="fm-article-related-title">{title}</span> : title}
            </Link>
          </li>;
        })}
      </ul>
    </section>}
  </>;
  const body = <>
    {slug === "seven-sins-virtues-test" && <SinsPortraits locale={locale} profileId={profile.id} />}
    {slug === "seven-sins-virtues-test" && <SevenSinsExploreLink locale={locale} labelOverride={openingSinsAnchor} />}
    <ArchiveReadingSnapshot slug={slug} id={profile.id} locale={locale} />
    {(getArchiveExperience(slug) || ["cyberpunk-edgerunners", "chiikawa", "aura-color"].includes(slug) || isModeABatchTwo(slug) || isModeABatchThree(slug) || isModeABatchFour(slug)) && <PublicGuideShare url={publicGuideUrl(path)} locale={locale} />}
    {quiz.slug === "space-marine-chapter" && <SpaceMarineChapterGuideIntro profile={profile} locale={locale} />}
    {quiz.slug === "moon-phase" && <section className="my-6 space-y-4" data-moon-phase-public-diagram>
      <Image unoptimized src={moonPhaseImage(profile.id)} width={180} height={180} alt={zh ? `${moonPhasePresentation(profile.id)!.name.zh}月相示意图` : `${moonPhasePresentation(profile.id)!.name.en} phase diagram`} className="size-40 rounded-xl" />
      <p className="text-xl font-semibold">{moonPhasePresentation(profile.id)!.conclusion[locale]}</p>
      <p className="text-sm leading-7">{zh ? "这是公开月相意象指南，不是你的个人结果。" : "This is a public moon phase metaphor guide, not your personal result."} {moonPhaseDiagramNote[locale]}</p>
      <MoonPhaseShareCard ids={[profile.id]} locale={locale} publicGuide />
    </section>}
    {quiz.slug === "bleach" && <section className="my-6 space-y-4" data-bleach-public-portrait>
      <Image unoptimized src={bleachPortraitPath(profile.id)} width={156} height={180} alt={zh ? `${profile.title.zh}的原创同人人物意象` : `Original fan portrait of ${profile.title.en}`} className="rounded-xl" />
      <p className="text-xl font-semibold">{bleachPresentation(profile.id)?.conclusion[locale]}</p>
      <p className="text-sm leading-7">{zh ? "本页是公开人物指南，不表示你已获得这一结果；完成21题后才能看到本次匹配。" : "This is a public character guide, not your assigned result. Complete 21 questions to see your own match."}</p>
      <a href="#bleach-character-directory" className="inline-flex min-h-11 items-center font-semibold underline">{zh ? "对照全部七位角色" : "Compare all seven characters"}</a>
      <BleachShareCard ids={[profile.id]} locale={locale} publicGuide />
    </section>}
    {quiz.slug === "philosopher-personality-test" && <div className="mb-5 space-y-3">
      <div className="max-w-44"><PhilosopherPortrait id={profile.id} locale={locale} eager /></div>
      <p className="text-sm leading-7">{zh ? "这是一份公开原典阅读指南，不是个人测试记录。插画是原创人物意象，并非经核实的历史容貌。" : "This is a public primary-text reading guide, not a personal test record. The original illustration is imagined, not a verified historical likeness."}</p>
      <PhilosopherShareCard ids={[profile.id]} locale={locale} publicGuide />
    </div>}
    {quiz.slug === "aura-color" && <div className="mb-5 grid w-full max-w-56">
      <QuizResultArtwork slug={quiz.slug} id={profile.id} />
    </div>}
    {hasFantasyArtwork(quiz.slug) && <FantasyPortrait slug={quiz.slug} id={profile.id} name={profile.title[locale]} large />}
    {quiz.slug === "chiikawa" && <ChiikawaPortrait id={profile.id} className="mb-5 size-32 rounded-xl sm:size-44" />}
    {quiz.slug === "cyberpunk-edgerunners" && <EdgerunnersPortrait id={profile.id} className="mb-5 size-32 rounded-xl sm:size-44" />}
    <p className="mb-5 text-sm leading-7 text-slate-600">{zh ? "公开完整参考，不含任何人的作答记录。" : "Public reference guide, without anyone’s personal answers or scores."}</p>
    <Link prefetch={false} className="mb-6 inline-block min-h-11 py-2 font-semibold underline" href={`${entry}#take-test`}>{entertainmentGuideStartLabel(slug, locale) ?? ((quiz.kind === "data-entry" || quiz.kind === "ten-key" || quiz.kind === "typing") ? (zh ? "免费开始60秒练习" : "Start free 60-second practice") : (zh ? "免费开始完整测试" : "Start the full test for free"))}</Link>
    {quiz.slug === "chiikawa" && (
      <Link prefetch={false} className="mb-6 ml-0 block w-fit min-h-11 py-2 font-semibold underline sm:ml-5 sm:inline-block" href={`${entry}#questionnaire-results`}>
        {zh ? "比较全部六位角色" : "Compare all six character matches"}
      </Link>
    )}
    {quiz.slug === "aura-color" && <Link prefetch={false} className="mb-6 ml-5 inline-block min-h-11 py-2 font-semibold underline" href={`${entry}#questionnaire-results`}>
      {zh ? "对照七种光环颜色" : "Compare all seven aura colors"}
    </Link>}
    {quiz.slug === "work-traits-reflection" && <WorkTraitsContext locale={locale} />}
    {quiz.slug === "work-activity-interests" && <WorkActivityContext locale={locale} />}
    <div className={editorial ? undefined : "rounded-xl border border-slate-200 bg-white p-5 sm:p-8"}><QuestionnaireResultReading navigation={editorial ? false : undefined} quizSlug={quiz.slug} profile={readingProfile} locale={locale} headingLevel={2} mode="guide" showSummary={readingProfile.summary[locale] !== profile.summary[locale]}
      sectionSupplement={slug === "seven-sins-virtues-test" && id === "recognition-reading"
        ? { sectionId: "numbers", content: <RecognitionScoreComparisons locale={locale} /> }
        : sectionLink && { sectionId: sectionLink.sectionId, content: <p><SevenSinsContextLink label={sectionLink.label} />.</p> }} /></div>
    <QuizArticleLink slug={slug} locale={locale} guide={id} />
    {quiz.kind === "patronus20" && <PatronusWitness quiz={quiz} id={profile.id} locale={locale} />}
    <details className="my-6 border-t border-slate-200 pt-4"><summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold">{zh ? "本指南的适用范围与读法" : "Scope and reading notes for this guide"}</summary>
    <p className="my-5 leading-8 text-slate-600">{quiz.kind === "patronus20" ? (zh ? "本页解释本版的固定守护意象、六维计数与归一化距离，并提供固定可达演示；它不含任何人的私人答卷，也不是官方分配、相似度概率或心理测量结果。" : "This guide explains an original guardian image, six counts and normalized distance, with a fixed reachable example. It contains no private answer pattern and is not an official assignment, resemblance probability or psychometric result.") : quiz.kind === "fds32" ? (zh ? "发表FDS完整32题 · 八份读法免费" : "32 published FDS items · Eight full guides free") : quiz.kind === "mini-orientation" ? (zh ? "本页是五个观察主题之一的完整通用指南，人人相同，不含个人回答或分布。不计算分数、均值、排名、概率或身份标签。3是对题目暂不确定，跳过不推断。所有观察可不做，无须接触、公开或证明自己。" : "This is one of five complete general reflection guides, identical for everyone, without personal responses or distributions. No score, mean, ranking, probability or identity label is computed. A 3 is uncertainty about a statement; skips are not inferred. All observations are optional, without contact, disclosure or proof required.") : quiz.kind === "mini-conflict" ? (zh ? "本页为四组六题之一的完整通用指南，不含个人回答、数值或个人解释。每组至少四个数字才显示个人原始和与均值；跳过不补值，信息不足不推断。数值不能确立或排除现实伤害、危险性或法律责任，不替别人作答，不要求联系、原谅或恢复信任。" : "This is one complete general guide to a six-statement part, without personal responses, values or interpretation. A personal sum and mean require four numeric answers; skips are not replaced and insufficient information is not inferred. Values cannot establish or rule out actual harm, dangerousness or legal responsibility. Do not assess others or require contact, forgiveness or restored trust.") : quiz.kind === "pss4" ? (zh ? "本页说明PSS-4的0—16原始总分、反向项与阅读限制，不含个人回答或总分。中文题干和回答锚为本站独立译文。" : "Read the PSS-4 raw total, reverse keys and interpretation limits without publishing personal answers or a total. Chinese prompts and answer labels are an independent site translation.") : quiz.kind === "stress-reflection4" ? (zh ? "本页完整解释这份原创四题回看的0—16总分、混合回答与情境。每个人使用同一公开地址，不含个人回答或总分；它不是标准PSS-4分数读法。" : "This complete guide explains the original four-prompt 0–16 total, mixed answers and context. Everyone uses the same public address, without personal responses or a total. It is not a standard PSS-4 score guide.") : quiz.kind === "four-axes" ? (zh ? "本页完整解释这一轴的两端与混合回答；任何分数都使用同一公开地址，不含个人答案或政治位置。" : "This page explains both ends and mixed responses. Every score uses the same public address, without personal answers or political positions.") : quiz.kind === "mini-shadow" ? (zh ? "本页是五组压力反应之一的完整通用指南，不含个人回答、数值或个人解释。20题全部有效后才产生五组独立原始和与均值；3为有效的不确定或视情况。不分高低或风险，不选主导人格，也不把近期自报升级为隐藏自我、动机或诊断。所有事实观察均可跳过，安全优先。" : "This is one of five complete general response guides, without personal responses, values or interpretations. All 20 valid statements are required for five separate sums and means; a 3 is valid uncertainty or depends. There are no cutoffs, risk grades or dominant personalities, and recent self-report does not establish a hidden self, motive or diagnosis. Every observation is optional, with safety first.") : quiz.kind === "preparation-actions20" ? (zh ? "本页是五组原创准备行动之一的完整通用指南，不含个人选择、阶段计数或均分。每组四项都为数值时才显示个人合计与0—3均分；非数值项仅撤本组数字，不补零、不折算。全部不计分也可读五篇全文，不产生准备率、人格排名或就业预测。" : "This is one of five complete general guides to original preparation actions, without personal selections, stage counts or means. Each group requires four numeric selections for its raw sum and 0–3 mean. A non-rating choice withholds only its own group’s numbers, without zero imputation or rescaling. All non-rating choices keep every full guide, without a readiness percentage, personality ranking or employment prediction.") : quiz.kind === "mini-coping" ? (zh ? "本页完整讨论一组六次比较中的两种方式，包含各自情境、计数算例、可并用的情况、观察行动与边界。这里只提供通用全文，不含个人次数或选项。四组分别读；3:3并列不等于完美平衡，不分年龄、成熟等级、能力或心理健康。所有八侧说明免费开放。" : "This full guide discusses both approaches within six relative comparisons, with contexts, count examples, ways they can coexist, an observation and limits. It contains general text, without personal counts or options. Read the four groups separately: a 3:3 tie is not perfect balance, and there are no age, maturity, ability or mental-health grades. All eight sides are fully free to read.") : quiz.kind === "mini-habit" ? (zh ? "本页是一个四题部分的完整通用指南，不含任何人的回答、数值或个人解释。五组各自至少三个数字回答才可计算均值；跳过不补零，信息不足不推断。所有通用全文免费开放，不诊断成瘾、不划分风险，也不把其他研究量表的验证转给本题本。" : "This is a complete general guide to one four-statement part, without anyone’s responses, values or personal interpretation. Each part needs at least three numeric responses for a mean; skips are not zero and insufficient information is not inferred. All general guides are free, without diagnosing addiction, grading risk or transferring validation from other research scales.") : quiz.kind === "mini-intimacy" ? (zh ? "本页完整解释一个六题部分的范围、算例、具体情境、反例和可选行动，不含个人答案或均分。3是有效的不确定或视情况；网页新增不计分选项只暂不给所属组数值。四篇全文始终开放，不排名、不分亲密类型，不以偏好代替当下同意或要求披露。" : "This full guide explains one six-item part through scope, arithmetic, concrete scenes, counterexamples and optional actions. It contains no personal answers or mean. A 3 is valid uncertain or depends; the website’s added unscored choice withholds only its own group’s numbers. All four full guides remain open without ranking, an intimacy type, a substitute for present consent or a demand for disclosure.") : quiz.kind === "mini-breakup" ? (zh ? "本页是四组之一的完整通用复盘指南，不含任何人的答案或均分。源二十四题保留1—5数值与有效中点3；网站新增不计分选项，一项跳过只暂不给所属六题组的均分。所有全文仍可读，不判断分手原因、双方责任、适配或复合。暴力、胁迫与控制不归入普通沟通分歧，支持不取决于分数。" : "This is one of four complete general review guides, without anyone’s answers or means. The twenty-four source items retain 1–5 numeric choices and the valid uncertain midpoint 3. The website adds an unscored choice; a skip withholds only its own six-item group’s mean. Every full guide remains readable, without deciding breakup causes, responsibility, compatibility or reconciliation. Violence, coercion and control are not ordinary communication differences, and support does not depend on a score.") : quiz.kind === "holding-back35" ? (zh ? "本页完整说明一个原创日常主题，不含任何人的回答或均分。35题分为七组，每组五个频率数值齐全才给独立均分；一项不计分只使所属组均分暂不可用。七份指南始终开放，不生成总分、主导类型、严重度档或排名。本观察不是IPRS量表，不继承其验证；想象主题有意仅限日常神游与实际活动的错位。" : "This complete guide explains one original everyday topic without anyone’s answers or mean. The 35 scenarios form seven five-item groups. A group needs all five numeric frequency choices for its separate mean; an unscored choice withholds only its own mean. All seven guides remain open, without an overall score, dominant type, severity band or ranking. This is not the IPRS instrument and does not inherit its validation; imagined scenarios deliberately covers everyday absorption displacing an intended activity only.") : quiz.kind === "fscrs22" ? (zh ? "本页完整解释 FSCRS 的一个来源部分，不含个人答案或读数。来源三个部分各有 9、5、8 条陈述，保留 2019 年论文的 1—5 编码；本网页新增跳过选项，任一条跳过只使所属部分不计分。完整解释始终开放，不分主声音、诊断或风险类别；中文为尚未独立验证的工作译文。" : "This page explains one source part of the FSCRS, without personal answers or readouts. The three source groups contain 9, 5 and 8 statements and retain the 2019 paper’s 1–5 coding. This web edition adds optional skips; a skip withholds only its own part. Every full explanation is public, without a winning voice, diagnosis or risk category. Chinese is a working translation without independent validation.") : quiz.kind === "mini-friction" ? (zh ? "本页是原五组之一的完整互动读法，不含个人答案或均值。源四题和4—20、均值1—5，二十题全部有效才个人解释。五组分别读，无排名、总分或他人评价；中点3有效，无NA，可不作答先读全文。" : "This is one of five full source interaction readings, without personal responses or means. Each four-item sum ranges 4–20 and mean 1–5; all twenty valid responses precede any personal interpretation. Five groups stay separate, without ranking, a total or another person’s evaluation. Midpoint 3 is valid, with no NA; read freely before answering.") : quiz.kind === "ctl41" ? (zh ? "本页解释2018 CTL-I一个源领域，不是私人答卷。六域分别求和及均值，无总分、域排名或能力等级；四十一项有效才个人计分，源无NA，可退出无分阅读。英文按原表一，新中译与网页不继承源研究验证。" : "This page explains one source domain of the 2018 CTL-I, without a private attempt. Six sums and means remain separate, with no overall score, domain ranking or capacity level. All forty-one responses must be valid; the source has no NA, and you may exit and read without a score. English follows Table 1; the new Chinese and web display do not inherit source validation.") : quiz.kind === "parenting-practices" ? (zh ? "本页解释一个通用养育框架，并提供具体情境、反例和可选下一步。个人两项均分不会自动分配四种风格，阅读本页也不表示你属于此风格。" : "This page explains a general parenting framework with situations, counterexamples and optional next steps. Two personal means do not assign one of four styles, and reading this page does not classify you.") : quiz.kind === "spq92" ? quiz.introduction[locale] : quiz.kind === "adexi14" ? (zh ? "本页解释ADEXI十四题整体原始合计或其中一个分项的合计与均分，不是个人成绩、临床分档或能力排名。工作记忆九题、抑制五题均按原键分组；整体只相加十四题，不平均两个均分。一个跳题暂不给所在分项及整体，另一完整部分仍可读；三份完整指南始终公开。" : "This page explains the ADEXI fourteen-item overall raw sum or one part’s sum and labelled mean, not a personal score, clinical band or capacity ranking. Nine working-memory and five inhibition items follow the original key. The overall adds fourteen items without averaging the two means. A skip withholds its part and overall while a complete other part remains available; all three full guides are public.") : quiz.kind === "ptq15" ? (zh ? "本页解释PTQ十五题总分或一个分量表的原始和，不是个人成绩或严重程度档位。原英文、0—4选项及9／3／3分组来自正式论文附录；中文是未验证的费马工作译文。各部分题量不同，不按原始和排名；任一不计分使所属部分与总分保留不足，四份完整指南始终公开。" : "This page explains the PTQ fifteen-item total or one raw subscale sum, not a personal score or severity band. The original English, 0–4 anchors and 9/3/3 grouping follow the published appendix. Chinese is an unvalidated FermatMind working translation. Parts have unequal item counts and are not ranked by raw sums. An unscored item withholds its own part and the total; all four full guides remain public.") : quiz.kind === "interaction-pairs" ? (zh ? "本页完整比较一组六次互动选择的两侧，不含私人次数或综合魅力类型。24题完整后四组分别呈现，3:3保留两侧；现实中可并用，不衡量客观吸引力、人气或他人好感。" : "This full guide compares both sides of one six-choice interaction group, without private counts or a combined attractiveness type. All 24 responses are needed for the four separate groups; a 3:3 tie keeps both sides. Both approaches can coexist in life. They do not measure attractiveness, popularity or other people’s liking.") : quiz.kind === "work-role12" ? (zh ? "本页完整解释四项任务中的参与情境、类别计数、具体练习与限制，不包含任何人的回答。四种类别不排序，不生成职业等级；全部未评估也可阅读三份全文。" : "This full guide explains participation contexts, category counts, practical exercises and limits for four tasks, without anyone’s answers. Categories are not ranked or converted into career tiers. All three readings remain available for an entirely unassessed inventory.") : quiz.kind === "skills-evidence" ? (zh ? "本页解释五项任务实例的四种记录状态与计数，不含个人状态或能力分。近期可含失败实例，更早不代表技能丧失；四类不排序、不分熟练等级，全部暂不记录时也可读完四篇全文。" : "This guide explains four example-record states across five tasks, without personal states or an ability score. Recent examples can be unsuccessful; older does not mean lost skill. The four categories are not ranked or assigned proficiency levels. All four full readings remain available for an entirely unrecorded inventory.") : quiz.slug === "dark-tetrad-sd4" ? (zh ? "本页解释SD4一个七题研究分量表的题意、原始均值与限制，不是个人结果；四项不加总、不分型、不作诊断。" : "This guide explains one seven-item SD4 research subscale, its raw mean and limits. It is not a personal result; the four means are not combined, typed or used for diagnosis.") : quiz.kind === "tipi10" ? (zh ? "本页解释TIPI一个维度的两题计分、场合与局限，不是个人答卷。十题有效才生成五项独立原始均值；无总分、常模百分位或类型。中文为费马工作译文，未独立验证。" : "This guide explains one TIPI two-item domain, its scoring, context and limits, without a personal attempt. All ten valid responses produce five separate raw means, without a total, norm percentile or type. Chinese is a FermatMind working translation without independent validation.") : quiz.kind === "saps" ? (zh ? "本页完整解释SAPS一个维度的题意、四题均值、算例与读法，不是私人答卷。标准与差距分别呈现，完整八题均有效才计算，不补缺答、不合总分、不设百分位或派型。两篇指南均可先读；中文为经费马编辑复核、尚未独立验证的工作译稿。" : "This full guide explains one SAPS dimension, its four-item mean, examples and reading, without a private attempt. Standards and Discrepancy stay separate; all eight responses must be valid, without imputation, a combined total, percentiles or assigned types. Both guides are public. Chinese is a working translation reviewed by FermatMind editors without independent validation.") : quiz.kind === "scs26" ? (zh ? "本页完整解释SCS整体均分或一个组成部分，不是私人答卷、成长阶段或个人价值判断。六部分未取舍的计分后均值等权平均，不直接平均26题；负向部分区分原始与反向均分。一题跳过会暂不给所属部分与整体均分，其他完整部分保留。全部七份指南可先读；中文为尚未验证的新工作译本，不套用非正式分档或临床常模。" : "This full guide explains the SCS overall mean or one component, not a private attempt, growth stage or personal-worth judgment. Six unrounded keyed part means receive equal weight; the 26 items are not directly averaged. Negative components distinguish raw and reversed means. A skip withholds its part and the overall mean while other complete parts remain. All seven guides can be read first. Chinese is a new unvalidated working translation; no informal bands or clinical norms are applied.") : quiz.kind === "cbi" ? (zh ? "本页完整解释一个CBI源模块的题文、原均分、算例与支持边界，不是私人答卷或风险档位。本版使用完整个人六题与工作七题，不施测服务对象六题；个人至少三项、工作至少四项有效才显示所属均分，缺失不补零，不合成总分或诊断。中译为费马工作版本，未建立本地效度或测量等值。" : "This full guide explains one CBI source module, its original mean, worked examples and support boundaries. It is not a private attempt or risk band. This edition uses the complete six-item personal and seven-item work modules without the six client-related items. Means need at least three personal or four work ratings; missing is not zero, and no combined total or diagnosis is generated. Chinese is a FermatMind working translation without established local validity or measurement equivalence.") : quiz.kind === "rosenberg" ? (zh ? "本页完整解释RSES十项0—30原始总分的连续读法、不同组合与资料不足，不是个人成绩或固定类型。五项反向计分，十条全部有效才求和，不用统一正常区间或高低分档。英文来自马里兰大学展示的公有领域条目，中文为尚未验证等值的新工作译文。" : "This complete guide explains the RSES ten-item 0–30 raw-total continuum, different response patterns and insufficient information. It is not a personal score or fixed type. Five items are reverse-keyed, and all ten scale responses are required for a sum, without a universal normal range or high/low bands. English follows the public-domain items shown by the University of Maryland; Chinese is a new working translation without established equivalence.") : quiz.kind === "political-coordinates" ? quiz.introduction[locale] : quiz.kind === "data-entry" ? (zh ? "本页完整解释一种虚构记录模式的60秒结构化录入、字段精确准确率、字符KPH、算例与改错，不是成绩档位或私人输入记录。两份指南均可先读，任何速度均提供全部内容。字符KPH来自最终已提交字符，不是物理按键数；速度与字段准确率分别呈现，不转换招聘资格或能力等级。" : "This full guide explains one fictional record mode’s 60-second structured entry, exact-field accuracy, character KPH, worked examples and corrections. It is not a score band or private input record. Both guides are public, with all content available at every speed. Character KPH uses final committed characters rather than physical keystrokes. Speed and field accuracy remain separate, without hiring qualifications or ability bands.") : quiz.kind === "secs" ? (zh ? "本页解释2013年美国SECS一个历史议题领域，不含个人评分或均分。完整十二项保留原英文、两处反向键及社会七项／经济五项分组；两域分别显示描述性均分，任一NA仅使所属域保留不足。不是保守程度百分比、人口常模、政党或象限身份，两份完整指南均可先读。" : "This page explains one historical domain of the 2013 U.S. SECS, without personal ratings or means. All twelve original English terms, two reverse keys and seven-social/five-economic grouping are retained. The two domains show separate descriptive means; any NA withholds only its own domain. They are not percentages conservative, population norms, parties or quadrant identities. Both full guides can be read first.") : quiz.kind === "paired-dimensions" ? (zh ? "本页完整说明其中一个维度的一侧或并列次数，不是私人答卷或综合恋爱类型。24题全部有效后，两个维度分别给出原始次数与完整说明；四份单侧及两份并列指南均可先读，不跨维度排名。" : "This full guide explains one side or a tie within one dimension, not a private attempt or combined romantic type. After all 24 valid choices, the two dimensions show separate raw counts and complete explanations. All four side guides and both tie guides can be read first, without ranking across dimensions.") : quiz.kind === "typing" ? (zh ? "本页完整解释一种输入语言的60秒练习、单位、算例、修正和限制，不是成绩等级或私人输入记录。英文字词按每5个已提交字符计WPM，中文单列每分钟字符数；两种模式不直接排名或转换招聘资格。两份指南均可先读，实际练习只描述本设备本次最终输入。" : "This full guide explains one language’s 60-second practice, units, worked examples, corrections and limits. It is not a score band or private typing record. English WPM uses five committed characters per word; Chinese characters per minute are shown separately. The modes do not create a shared ranking or hiring qualification. Both guides can be read first; an attempt describes only the final input on this device.") : quiz.kind === "ten-key" ? (zh ? "本页完整解释一项数字录入模式的单位、算例、改错和限制，不是成绩等级或个人答卷。所有三份指南都可先读；实际练习只描述本设备、本模式的一段60秒输入，不转换招聘资格或人格。" : "This full guide explains one entry mode’s units, worked examples, editing rules and limits. It is not a score band or private attempt. All three guides are public; an actual round describes only one 60-second task on this device and mode, without hiring or personality conversions.") : quiz.kind === "attachment" ? (zh ? "本页解释成人两维框架的一种风格原型，不是本次派给你的类型或私人答卷。完整测试分别呈现关系担心与亲近退缩的连续均分，四份说明都可先读，不以固定阈值划分人群。" : "This page explains one adult prototype in a two-dimensional framework, not a type assigned to you or a private attempt. The full test presents continuous means for worry and distance from closeness. All four guides can be read first, without fixed cutoffs dividing people into groups.") : quiz.kind === "affection" ? (zh ? "本页解释同一种关心方式的表达与接收两侧，不是个人答卷或均分。完整测试分别呈现十项自评；每侧至少3条有效评分才显示均分，不排名或强派类型。" : "This guide explains giving and receiving for one way of caring, not a personal attempt or mean. The full test presents ten separate summaries; each side needs at least three ratings for a mean, without ranking or forced types.") : quiz.kind === "optimism" ? (zh ? "本页是IPIP乐观原始总分的一份公开读法，不是私人答卷或固定人格。十条全部有效才生成个人总分与均分；五份阅读区域及18、26、34、42边界两份并列为本站编辑约定，不是官方类型或人群常模。" : "This is one public reading of an IPIP Optimism raw total, not a private attempt or fixed personality. All ten ratings are required for a personal total and mean. Five regions and both adjacent guides at 18, 26, 34 and 42 are website editorial conventions, not official types or population norms.") : quiz.kind === "extraversion" ? (zh ? "本页是IPIP外向性原始分数的一种公开读法，不是个人答卷。十项全部有效才生成总分和均分；四种阅读区间与边界并列是本站约定，不是IPIP官方人格分类或人群常模。" : "This is a public reading of an IPIP extraversion raw score, not a personal attempt. All ten ratings are required for a total and mean. Four reading bands and adjacent boundary matches are website conventions, not official IPIP personality categories or population norms.") : quiz.kind === "alignment" ? (zh ? "本页是两轴九阵营框架的公开解释，不是个人答卷或道德判定。完成24题后才显示本次计数与全部边界匹配；这里可以先读含义、相邻比较和计分局限。" : "This is a public explanation of a two-axis character alignment, not a personal attempt or moral verdict. Your counts and every boundary match appear only after all 24 items; read the meaning, neighbouring comparisons and scoring limits here first.") : quiz.kind === "weton-story35" ? (zh ? "本页是原创虚构故事组合全文，不是个人答卷或出生人格。星期角色与市日视角是本版编辑索引，历法与neptu只作独立文化参考；无需作答即可阅读。" : "This is a full original fictional story pairing, without a personal attempt or birth personality. Weekday roles and pasaran lenses are this edition’s editorial indexes; calendar and neptu are separate cultural references. No prior answers are needed.") : quiz.kind === "bpi21" ? (zh ? "本页解释发表BPI-21中一个选项键的文化背景、计数算术与版本范围，不是个人答卷或体质判定。无需先答题即可阅读全文；完整计分选择同时呈现三个计数，任一未评分就不显示全部个人数值。" : "This public guide explains one published BPI-21 option key, its cultural context, arithmetic and edition limits. It is not a personal attempt or constitution verdict. No prior answers are needed; complete scored choices show all three counts, while any unscored response withholds every personal value.") : quiz.kind === "likert" ? (zh ? `本页说明其中一部分的计算和读法，不是你的个人均分。完整作答后会同时呈现${quiz.directions.length}部分；资料不足时明确显示，不用零分代替。` : `This guide explains one part of the reflection, not your personal mean. A complete attempt presents all ${quiz.directions.length} parts together and marks insufficient information explicitly, rather than substituting a zero.`) : (zh ? "本页介绍满足对应原始计数规则时怎样阅读结果，不关联任何人的答案或成绩。你可以先阅读，再决定是否作答。" : "This guide explains how to read a result when its raw-count rule is met. It is not a record of anyone's answers or score. You can read it before deciding whether to take the test.")}</p>
    </details>
    {quiz.slug === "character-strengths" && <QuestionnaireCharacterSource locale={locale} />}
    {quiz.slug === "people-pleaser" && <QuestionnairePpsAttribution locale={locale} />}
    {quiz.kind === "rosenberg" && <aside data-rosenberg-source className="my-6 text-sm leading-7"><p>{zh ? "英文原题与反向键来自马里兰大学公开版本；中文为费马工作译文，尚未建立效度或跨语言等值。" : "English items and reverse keys follow the University of Maryland public edition. Chinese is a FermatMind working translation without established validity or language equivalence."}</p><p className="mt-3"><a className="underline" href="https://socy.umd.edu/about-us/rosenberg-self-esteem-scale">{zh ? "原来源与现行公有领域声明" : "Original source and current public-domain notice"}</a>{" · "}<a className="underline" href="https://socy.umd.edu/about-us/using-rosenberg-self-esteem-scale">{zh ? "原条目与0—30计分说明" : "Original items and 0–30 scoring instructions"}</a></p></aside>}
    {quiz.slug === "morality-6" && <QuestionnaireMfq2Attribution locale={locale} />}
    {quiz.kind === "cbi" && <QuestionnaireCbiAttribution locale={locale} />}
    {quiz.kind === "fds32" && <QuestionnaireFds32Attribution locale={locale} />}
    {quiz.kind === "ctl41" && <QuestionnaireCtl41Attribution locale={locale} />}
    {quiz.slug === "dark-tetrad-sd4" && <QuestionnaireSd4Attribution locale={locale} />}
    {quiz.kind === "tipi10" && <Tipi10Attribution locale={locale} />}
    {quiz.kind === "saps" && <QuestionnaireSapsAttribution locale={locale} />}
    {isFscrs22ConfigurationValid(quiz) && <><QuestionnaireFscrs22Support support={quiz.fscrs22.support} locale={locale} /><QuestionnaireFscrs22Attribution quiz={quiz} locale={locale} /></>}
    {quiz.kind === "mini-virtues" && <aside data-mini-virtues-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "virtues-source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}</aside>}
    {quiz.kind === "mini-orientation" && <aside data-mini-orientation-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}</aside>}
    {quiz.kind === "mini-conflict" && <aside data-mini-conflict-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}</aside>}
    {quiz.kind === "mini-habit" && <aside data-mini-habit-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}</aside>}
    {quiz.kind === "mini-intimacy" && <aside data-mini-intimacy-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}</aside>}
    {quiz.kind === "mini-shadow" && <aside data-mini-shadow-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}</aside>}
    {quiz.kind === "mini-coping" && <aside data-mini-coping-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}</aside>}
    {quiz.kind === "mini-breakup" && <aside data-mini-breakup-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}</aside>}
    {quiz.kind === "holding-back35" && <aside data-holding-back35-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}{quiz.references?.map(reference => <p key={reference.url}><a className="underline" href={reference.url}>{reference.title[locale]}</a></p>)}</aside>}
    {quiz.kind === "spq92" && <aside data-spq92-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}{quiz.references?.map(reference => <p key={reference.url}><a className="underline" href={reference.url}>{reference.title[locale]}</a></p>)}</aside>}
    {quiz.kind === "adexi14" && <aside data-adexi14-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source-action")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}{quiz.references?.map(reference => <p key={reference.url}><a className="underline" href={reference.url}>{reference.title[locale]}</a></p>)}</aside>}
    {quiz.kind === "preparation-actions20" && <aside className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source-boundary")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}{quiz.references?.map(reference => <p key={reference.url}><a className="underline" href={reference.url}>{reference.title[locale]}</a></p>)}</aside>}
    {quiz.kind === "ptq15" && <aside data-ptq15-source className="my-6 space-y-3 text-sm leading-7">{quiz.guide.find(section => section.id === "source")?.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[locale]}</p>)}{quiz.references?.map(reference => <p key={reference.url}><a className="underline" href={reference.url}>{reference.title[locale]}</a></p>)}</aside>}
    {!editorial && related}
    {slug === "bleach" && <BleachCharacterDirectory quiz={quiz} locale={locale} publicGuide />}
    <section className="my-8 space-y-5 leading-8 [overflow-wrap:anywhere]"><h2 className="text-2xl font-semibold">{(quiz.kind === "skills-evidence" || quiz.kind === "work-role12") ? (zh ? "实例记录与阅读问题" : "Inventory and reading questions") : (zh ? "计分与阅读问题" : "Scoring and reading questions")}</h2>{quiz.faq.slice(0, 3).map((faq, index) => <section key={index}><h3 className="font-semibold">{guideCopy && index === 2 ? guideCopy.comparison : faq.question[locale]}</h3><p className="mt-2">{(slug === "disc" || slug === "response-color" || slug === "moral-alignment" || slug === "jungian-archetype" || slug === "introvert-extrovert" || slug === "temperament" || slug === "love-languages" || slug === "attachment-styles" || slug === "communication-style" || slug === "leadership-style" || slug === "humor-style-test" || slug === "travel-personality-test" || slug === "aesthetic-core-test" || slug === "music-taste-test" || slug === "people-pleaser" || slug === "difficult-person-test" || slug === "likable-person-test" || slug === "procrastinator-type-test" || slug === "learning-style" || slug === "character-strengths" || slug === "tsundere-dere-type" || slug === "hogwarts-house-quiz" || slug === "greek-god" || slug === "which-tarot-card-are-you" || slug === "what-element-am-i" || slug === "aura-color" || slug === "past-life" || slug === "moon-phase" || slug === "bojack-horseman-character-quiz" || slug === "chiikawa" || slug === "disney-princess" || slug === "naruto-character" || slug === "death-note" || slug === "bleach" || slug === "star-wars-character" || slug === "hello-kitty" || slug === "dungeons-dragons-class" || slug === "type-ab" || slug === "sdt-motivation" || slug === "socionics" || slug === "optimism-pessimism" || slug === "values" || slug === "light-triad-test" || slug === "inner-child-personality-test") ? <DiscCitations text={guideCopy?.answers[index] ?? faq.answer[locale]} locale={locale} referencePath={entry} referencePrefix={quiz.slug} /> : faq.answer[locale]}</p>
      {slug === "moral-alignment" && index === 0 && quiz.references?.[0] && <p>
        <a className="inline-block min-h-11 py-2 underline" href={quiz.references[0].url + "#page=21"}>
          {zh ? "查看 SRD 5.2.1 第 21 页的九阵营框架（英文）" : "Read the nine alignments in SRD 5.2.1, p. 21"}
        </a>
      </p>}
    </section>)}</section>
    {slug === "seven-sins-virtues-test" && <SevenSinsExploreLink locale={locale} />}
    <Link prefetch={false} className="inline-block min-h-11 py-2 font-semibold underline" href={`${entry}#take-test`}>{(quiz.kind === "data-entry" || quiz.kind === "ten-key" || quiz.kind === "typing") ? (zh ? "返回练习，选择输入模式" : "Return to practice and choose an entry mode") : (zh ? "返回测试，作出自己的选择" : "Return to the test and make your own choices")}</Link>
  </>;
  const languages = slug === "seven-sins-virtues-test" && languageLinks(locale, sinsTest + "/results/" + id, await liveArticles());
  if (editorial) {
    return <>
      <EditorialGuide readingFamily={publicReadingFamily(slug, id)} subject={id}
        locale={locale}
        title={publicProfile.title[locale]}
        summary={publicProfile.summary[locale]}
        sections={readingProfile.sections}
        entry={entry}
        quizTitle={quiz.title[locale]}
        guideLabel={guideLabel}
        related={related}
        schema={schema}
      >
        {body}
      </EditorialGuide>
      {languages}
    </>;
  }
  return <><main className="bg-slate-50 py-10 text-slate-950"><Container className="max-w-3xl">
    {schema}
    {context}
    <h1 className="mt-3 text-4xl font-semibold leading-tight [overflow-wrap:anywhere]">{publicProfile.title[locale]}</h1>
    <p className="my-5 leading-8 text-slate-700">{publicProfile.summary[locale]}</p>
    {body}
  </Container></main>
    {languages}
  </>;
}
