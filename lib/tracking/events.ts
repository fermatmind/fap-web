import {
  SEO_CONVERSION_DIMENSION_FIELDS,
  SEARCH_INTELLIGENCE_TRACKING_FIELDS,
  TRACKING_ATTRIBUTION_FIELDS,
  normalizeSeoConversionSessionId,
} from "@/lib/tracking/attribution";
import {
  isSensitiveTrackingIdentifierField,
  isUrlValuedTrackingField,
  maskTrackingIdentifier,
  sanitizeAnalyticsTrackingUrl,
} from "@/lib/tracking/privacy";

export const TRACKING_EVENTS = {
  FUN_START: "fun_start",
  FUN_COMPLETE: "fun_complete",
  FUN_RESULT_VIEW: "fun_result_view",
  FUN_SHARE: "fun_share",
  // Standard commercial funnel events (COMMERCIAL-CONTRACTS-FOUNDATION-01)
  LANDING_PV: "landing_pv",
  ARTICLE_TO_TEST_CLICK: "article_to_test_click",
  START_TEST: "start_test",
  COMPLETE_TEST: "complete_test",
  VIEW_RESULT: "view_result",
  RETURN_PUBLIC_CONTENT: "return_public_content",
  CLICK_DEEP_REPORT: "click_deep_report",
  BEGIN_CHECKOUT: "begin_checkout",
  PURCHASE_SUCCESS: "purchase_success",
  REPORT_UNLOCK: "report_unlock",
  REPORT_READY: "report_ready",
  CONTINUE_EXPLORATION: "continue_exploration",
  PRIVATE_URL_SEEN: "private_url_seen",

  // Legacy events (keep for backward compatibility)
  VIEW_LANDING: "view_landing",
  VIEW_TEST: "view_test",
  VIEW_TEST_LANDING: "view_test_landing",
  START_ATTEMPT: "start_attempt",
  SUBMIT_ATTEMPT: "submit_attempt",
  REVISIT_RESULT: "revisit_result",
  SHARE_RESULT: "share_result",
  ACCURACY_FEEDBACK: "accuracy_feedback",
  VIEW_PAYWALL: "view_paywall",
  CLICK_UNLOCK: "click_unlock",
  CREATE_ORDER: "create_order",
  PAYMENT_CONFIRMED: "payment_confirmed",
  PAYMENT_FAILED: "payment_failed",
  ABANDONED_PAYWALL: "abandoned_paywall",
  PURCHASE: "purchase",

  // BIG5 funnel events
  LANDING_VIEW: "landing_view",
  START_CLICK: "start_click",
  MBTI_LANDING_CTA_CLICK: "mbti_landing_cta_click",
  QUESTION_ANSWER: "question_answer",
  SUBMIT_CLICK: "submit_click",
  REPORT_VIEW_FREE: "report_view_free",
  PAYWALL_VIEW: "paywall_view",
  CHECKOUT_START: "checkout_start",
  PAY_SUCCESS: "pay_success",
  UNLOCK_SUCCESS: "unlock_success",
  REPORT_LOADED: "report_loaded",
  PDF_DOWNLOAD: "pdf_download",
  RETAKE_BLOCKED: "retake_blocked",

  // Clinical funnel events
  CLINICAL_START: "clinical_start",
  CLINICAL_SUBMIT: "clinical_submit",
  CLINICAL_REPORT_VIEW: "clinical_report_view",
  CLINICAL_PAYWALL_VIEW: "clinical_paywall_view",
  CLINICAL_CHECKOUT_START: "clinical_checkout_start",
  CLINICAL_UNLOCK_SUCCESS: "clinical_unlock_success",
  CLINICAL_CRISIS_VIEW: "clinical_crisis_view",
  CLINICAL_CRISIS_RESOURCE_ACTION: "clinical_crisis_resource_action",

  // UI unification events
  UI_CARD_IMPRESSION: "ui_card_impression",
  UI_CARD_INTERACTION: "ui_card_interaction",
  UI_QUIZ_MILESTONE: "ui_quiz_milestone",
  UI_REPORT_LOADING_PHASE: "ui_report_loading_phase",
  INVITE_CTA_SHOWN: "invite_cta_shown",
  INVITE_LINK_COPIED: "invite_link_copied",
  INVITE_LINK_OPENED: "invite_link_opened",
  INVITE_PROGRESS_VIEWED: "invite_progress_viewed",
  RESULT_REVISIT_AFTER_INVITE: "result_revisit_after_invite",
  INVITE_STAGED_SUMMARY_VIEWED: "invite_staged_summary_viewed",
  INVITE_CREATE_START: "invite_create_start",
  INVITE_CREATE_SUCCESS: "invite_create_success",
  INVITE_CREATE_FAILED: "invite_create_failed",
  INVITE_SHARE_OR_COPY: "invite_share_or_copy",
  INVITE_PROGRESS_ADVANCED: "invite_progress_advanced",

  // Career center events
  CAREER_CENTER_VIEW: "career_center_view",
  CAREER_RECOMMENDATION_VIEW: "career_recommendation_view",
  CAREER_RECOMMENDATION_CLICK: "career_recommendation_click",
  CAREER_LANDING_VIEW: "career_landing_view",
  CAREER_JOB_INDEX_VIEW: "career_job_index_view",
  CAREER_JOB_DETAIL_VIEW: "career_job_detail_view",
  CAREER_FAMILY_HUB_VIEW: "career_family_hub_view",
  CAREER_RECOMMENDATION_INDEX_VIEW: "career_recommendation_index_view",
  CAREER_RECOMMENDATION_DETAIL_VIEW: "career_recommendation_detail_view",
  CAREER_JOB_SEARCH_SUBMIT: "career_job_search_submit",
  CAREER_JOB_SEARCH_RESULT_CLICK: "career_job_search_result_click",
  CAREER_JOB_INDEX_RESULT_CLICK: "career_job_index_result_click",
  CAREER_FAMILY_HUB_CHILD_CLICK: "career_family_hub_child_click",
  CAREER_JOB_DETAIL_CTA_CLICK: "career_job_detail_cta_click",
  CAREER_COMPARE_ENTERED: "career_compare_entered",
  CAREER_COMPARE_SUCCEEDED: "career_compare_succeeded",
  CAREER_WORKSHEET_ENTERED: "career_worksheet_entered",
  CAREER_WORKSHEET_STARTED: "career_worksheet_started",
  CAREER_WORKSHEET_OUTPUT_REQUESTED: "career_worksheet_output_requested",
  CAREER_WORKSHEET_COPY_SUCCEEDED: "career_worksheet_copy_succeeded",
  CAREER_WORKSHEET_DOWNLOAD_REQUESTED: "career_worksheet_download_requested",
  CAREER_WORKSHEET_PRINT_REQUESTED: "career_worksheet_print_requested",
  CAREER_SHORTLIST_ADD: "career_shortlist_add",
  CAREER_FEEDBACK_SUBMIT: "career_feedback_submit",
  CAREER_SUPPORT_LINK_CLICK: "career_support_link_click",
  CAREER_RECOMMENDATION_RESULT_CLICK: "career_recommendation_result_click",
  CAREER_RECOMMENDATION_MATCHED_JOB_CLICK: "career_recommendation_matched_job_click",
  CAREER_TRANSITION_PREVIEW_VIEW: "career_transition_preview_view",
  CAREER_TRANSITION_PREVIEW_TARGET_CLICK: "career_transition_preview_target_click",
  CAREER_ALIAS_RESOLUTION_SUBMIT: "career_alias_resolution_submit",
  CAREER_ALIAS_RESOLUTION_TARGET_CLICK: "career_alias_resolution_target_click",
  CAREER_ALIAS_RESOLUTION_NO_RESULT: "career_alias_resolution_no_result",
  CAREER_READY_SURFACE_EXPOSED: "career_ready_surface_exposed",
  CAREER_BLOCKED_SURFACE_EXPOSED: "career_blocked_surface_exposed",
  CAREER_CLAIM_BLOCKED_SURFACE_EXPOSED: "career_claim_blocked_surface_exposed",

  // RIASEC Trusted Result events
  RIASEC_RESULT_VIEW: "riasec_result_view",
  RIASEC_SHARE_VIEW: "riasec_share_view",
  RIASEC_PDF_VIEW: "riasec_pdf_view",
  RIASEC_ACTIVITY_EXPLORER_VIEW: "riasec_activity_explorer_view",
  RIASEC_FEEDBACK_OVERLAY_VIEW: "riasec_feedback_overlay_view",

  // Reliability and launch-day SLO events
  QUESTIONS_LOAD_FAILURE: "questions_load_failure",
  SUBMIT_FAILURE: "submit_failure",
  REPORT_LOAD_FAILURE: "report_load_failure",
  RESULT_LOAD_FAILURE: "result_load_failure",
  RESULT_GENERATION_TIMEOUT: "result_generation_timeout",
  RESULT_GENERATION_RECHECK: "result_generation_recheck",
  RESULT_GENERATION_RECOVERY_SUCCEEDED: "result_generation_recovery_succeeded",
  RESULT_GENERATION_FINAL_FAILURE: "result_generation_final_failure",
} as const;

export type TrackingEventName = (typeof TRACKING_EVENTS)[keyof typeof TRACKING_EVENTS];

export const CONTINUE_EXPLORATION_ACTION_CATEGORIES = {
  READ_RELATED_CONTENT: "read_related_content",
} as const;

export type ContinueExplorationActionCategory =
  (typeof CONTINUE_EXPLORATION_ACTION_CATEGORIES)[keyof typeof CONTINUE_EXPLORATION_ACTION_CATEGORIES];

const CONTINUE_EXPLORATION_FIELDS = [
  "action_category",
  "scale_code",
  "form_code",
  "locale",
  "entry_surface",
  "source_page_type",
  "organic_channel",
  "device_class",
  "result_state",
] as const;

export const STANDARD_COMMERCIAL_EVENTS = [
  TRACKING_EVENTS.LANDING_PV,
  TRACKING_EVENTS.ARTICLE_TO_TEST_CLICK,
  TRACKING_EVENTS.START_TEST,
  TRACKING_EVENTS.COMPLETE_TEST,
  TRACKING_EVENTS.VIEW_RESULT,
  TRACKING_EVENTS.RETURN_PUBLIC_CONTENT,
  TRACKING_EVENTS.CLICK_DEEP_REPORT,
  TRACKING_EVENTS.BEGIN_CHECKOUT,
  TRACKING_EVENTS.PURCHASE_SUCCESS,
  TRACKING_EVENTS.REPORT_UNLOCK,
  TRACKING_EVENTS.REPORT_READY,
  TRACKING_EVENTS.PRIVATE_URL_SEEN,
] as const satisfies readonly TrackingEventName[];

export type StandardCommercialEventName = (typeof STANDARD_COMMERCIAL_EVENTS)[number];

export const CANONICAL_SEO_FUNNEL_EVENTS = [
  TRACKING_EVENTS.START_TEST,
  TRACKING_EVENTS.COMPLETE_TEST,
  TRACKING_EVENTS.VIEW_RESULT,
  TRACKING_EVENTS.CLICK_DEEP_REPORT,
  TRACKING_EVENTS.BEGIN_CHECKOUT,
  TRACKING_EVENTS.PURCHASE_SUCCESS,
] as const satisfies readonly StandardCommercialEventName[];

export type CanonicalSeoFunnelEventName = (typeof CANONICAL_SEO_FUNNEL_EVENTS)[number];

export const SEO_CONVERSION_FUNNEL_EVENTS = [
  TRACKING_EVENTS.LANDING_PV,
  TRACKING_EVENTS.ARTICLE_TO_TEST_CLICK,
  TRACKING_EVENTS.START_TEST,
  TRACKING_EVENTS.COMPLETE_TEST,
  TRACKING_EVENTS.VIEW_RESULT,
  TRACKING_EVENTS.RETURN_PUBLIC_CONTENT,
] as const satisfies readonly StandardCommercialEventName[];

export type SeoConversionFunnelEventName = (typeof SEO_CONVERSION_FUNNEL_EVENTS)[number];

export const COMMERCIAL_EVENT_ALIASES = {
  [TRACKING_EVENTS.VIEW_LANDING]: TRACKING_EVENTS.LANDING_PV,
  [TRACKING_EVENTS.LANDING_VIEW]: TRACKING_EVENTS.LANDING_PV,
  [TRACKING_EVENTS.START_ATTEMPT]: TRACKING_EVENTS.START_TEST,
  [TRACKING_EVENTS.START_CLICK]: TRACKING_EVENTS.START_TEST,
  [TRACKING_EVENTS.CLINICAL_START]: TRACKING_EVENTS.START_TEST,
  [TRACKING_EVENTS.SUBMIT_ATTEMPT]: TRACKING_EVENTS.COMPLETE_TEST,
  [TRACKING_EVENTS.SUBMIT_CLICK]: TRACKING_EVENTS.COMPLETE_TEST,
  [TRACKING_EVENTS.CLINICAL_SUBMIT]: TRACKING_EVENTS.COMPLETE_TEST,
  [TRACKING_EVENTS.CLICK_UNLOCK]: TRACKING_EVENTS.CLICK_DEEP_REPORT,
  [TRACKING_EVENTS.CREATE_ORDER]: TRACKING_EVENTS.BEGIN_CHECKOUT,
  [TRACKING_EVENTS.CHECKOUT_START]: TRACKING_EVENTS.BEGIN_CHECKOUT,
  [TRACKING_EVENTS.CLINICAL_CHECKOUT_START]: TRACKING_EVENTS.BEGIN_CHECKOUT,
  [TRACKING_EVENTS.PURCHASE]: TRACKING_EVENTS.PURCHASE_SUCCESS,
  [TRACKING_EVENTS.PAY_SUCCESS]: TRACKING_EVENTS.PURCHASE_SUCCESS,
  [TRACKING_EVENTS.UNLOCK_SUCCESS]: TRACKING_EVENTS.REPORT_UNLOCK,
  [TRACKING_EVENTS.CLINICAL_UNLOCK_SUCCESS]: TRACKING_EVENTS.REPORT_UNLOCK,
  [TRACKING_EVENTS.REPORT_LOADED]: TRACKING_EVENTS.REPORT_READY,
} as const satisfies Partial<Record<TrackingEventName, StandardCommercialEventName>>;

export const SEO_FUNNEL_EVENT_ALIAS_MAP = {
  [TRACKING_EVENTS.REPORT_VIEW_FREE]: TRACKING_EVENTS.VIEW_RESULT,
  [TRACKING_EVENTS.CLINICAL_REPORT_VIEW]: TRACKING_EVENTS.VIEW_RESULT,
  [TRACKING_EVENTS.RIASEC_RESULT_VIEW]: TRACKING_EVENTS.VIEW_RESULT,
  ...COMMERCIAL_EVENT_ALIASES,
} as const satisfies Partial<Record<TrackingEventName, TrackingEventName>>;

export function normalizeTrackingEventName(eventName: TrackingEventName): TrackingEventName {
  const alias = COMMERCIAL_EVENT_ALIASES[eventName as keyof typeof COMMERCIAL_EVENT_ALIASES];
  return alias ?? eventName;
}

export function normalizeCommercialEventName(eventName: TrackingEventName): StandardCommercialEventName | null {
  const normalized = normalizeTrackingEventName(eventName);
  return STANDARD_COMMERCIAL_EVENTS.includes(normalized as StandardCommercialEventName)
    ? (normalized as StandardCommercialEventName)
    : null;
}

export function isCanonicalSeoFunnelEvent(eventName: string): eventName is CanonicalSeoFunnelEventName {
  return CANONICAL_SEO_FUNNEL_EVENTS.includes(eventName as CanonicalSeoFunnelEventName);
}

export function isPublicResultCtaAction(value: unknown): value is string {
  return typeof value === "string" && /^(?:entertainment|questionnaire)_result_[a-z0-9_]+$/.test(value);
}

export function isSeoConversionFunnelEvent(eventName: string): eventName is SeoConversionFunnelEventName {
  return SEO_CONVERSION_FUNNEL_EVENTS.includes(eventName as SeoConversionFunnelEventName);
}

const COMMON_BIG5_FIELDS = [
  "scale_code",
  "pack_version",
  "manifest_hash",
  "norms_version",
  "quality_level",
  "locked",
  "variant",
  "sku_id",
] as const;

const COMMON_CLINICAL_REPORT_FIELDS = [
  "scale_code",
  "locked",
  "variant",
  "quality_level",
  "crisis_alert",
  "locale",
] as const;

const COMMON_MBTI_ADAPTIVE_FIELDS = [
  "adaptiveContractVersion",
  "adaptiveFingerprint",
  "selectionRewriteReason",
  "contentFeedbackWeights",
  "actionEffectWeights",
  "recommendationEffectWeights",
  "ctaEffectWeights",
  "nextBestActionKey",
  "nextBestActionSection",
  "nextBestActionReason",
] as const;

const COMMON_INVITE_UNLOCK_FIELDS = [
  "scale_code",
  "unlock_stage",
  "unlock_source",
  "completed_invitees",
  "required_invitees",
  "target_attempt_id",
  "attempt_id",
  "form_code",
  "entry_surface",
  "locale",
] as const;

const COMMON_CAREER_ATTRIBUTION_FIELDS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content",
  "locale",
  "entry_surface",
  "source_page_type",
  "target_action",
  "landing_path",
  "route_family",
  "subject_kind",
  "subject_key",
  "query_mode",
] as const;

const COMMON_RIASEC_TRUSTED_RESULT_FIELDS = [
  "scale_code",
  "form_code",
  "score_space_version",
  "projection_version",
  "snapshot_bound",
  "activity_explorer_status",
  "activity_source_status",
  "feedback_overlay_status",
  "feedback_stream_status",
  "raw_feedback_included",
  "occupation_examples_policy",
  "locale",
] as const;

const COMMON_SEO_CTA_ATTRIBUTION_FIELDS = [
  "entry_surface",
  "source_page_type",
  "source_route_family",
  "source_slug",
  "target_action",
  "target_test_slug",
  "cta_id",
] as const;

const COMMON_ARTICLE_TO_TEST_CLICK_FIELDS = [
  "locale",
  "article_slug",
  "translation_group_id",
  "cta_id",
  "cta_priority",
  "target_test_slug",
  "source_path",
  "destination_path",
  "slug",
  "test_slug",
  "form_code",
  "scale_code",
  ...COMMON_SEO_CTA_ATTRIBUTION_FIELDS,
  ...SEO_CONVERSION_DIMENSION_FIELDS,
] as const;

const COMMON_COMMERCIAL_STANDARD_FIELDS = [
  "event_name",
  "event_version",
  "event_time",
  "locale",
  "route_family",
  "page_type",
  "source_path",
  "destination_path",
  "canonical_url",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "referrer_host",
  "entry_surface",
  "device_type",
  "browser_family",
  "country_or_region",
] as const;

const COMMON_COMMERCIAL_CONTENT_FIELDS = [
  "article_slug",
  "translation_group_id",
  "cta_id",
  "cta_priority",
  "target_test_slug",
  "target_action",
  "content_id",
  "topic_id",
] as const;

const COMMON_COMMERCIAL_ASSESSMENT_FIELDS = [
  "slug",
  "test_slug",
  "test_type",
  "scale_code",
  "scaleCode",
  "form_code",
  "test_version",
  "attempt_id_hash",
  "result_id_hash",
  "attemptIdMasked",
  "duration_ms",
  "durationMs",
  "duration_bucket",
  "answered_count",
  "question_count",
] as const;

const COMMON_COMMERCIAL_PAYMENT_FIELDS = [
  "sku",
  "currency",
  "value",
  "payment_provider",
  "order_id_hash",
  "transaction_id_hash",
  "checkout_session_id_hash",
  "entitlement_id_hash",
  "orderNoMasked",
  "report_type",
] as const;

const COMMON_COMMERCIAL_EVENT_FIELDS = [
  ...COMMON_COMMERCIAL_STANDARD_FIELDS,
  ...COMMON_COMMERCIAL_CONTENT_FIELDS,
  ...COMMON_COMMERCIAL_ASSESSMENT_FIELDS,
  ...COMMON_COMMERCIAL_PAYMENT_FIELDS,
  ...COMMON_SEO_CTA_ATTRIBUTION_FIELDS,
  ...SEO_CONVERSION_DIMENSION_FIELDS,
] as const;

const COMMON_CONVERSION_FIELDS = [
  "test_type",
  "test_version",
  "result_id_hash",
  "report_type",
] as const;

const EVENT_FIELD_WHITELIST: Record<TrackingEventName, readonly string[]> = {
  fun_start: ["slug", "form_code", "locale", "entry_surface", "target_action", "consent_state"],
  fun_complete: ["slug", "form_code", "locale", "entry_surface", "target_action", "consent_state"],
  fun_result_view: ["slug", "form_code", "locale", "entry_surface", "target_action", "consent_state"],
  fun_share: ["slug", "form_code", "locale", "entry_surface", "target_action", "consent_state"],
  landing_pv: [...COMMON_COMMERCIAL_STANDARD_FIELDS, "landing_path", ...SEO_CONVERSION_DIMENSION_FIELDS],
  view_landing: ["locale"],
  view_test: ["slug", "locale"],
  view_test_landing: ["slug", "locale"],
  article_to_test_click: [...COMMON_ARTICLE_TO_TEST_CLICK_FIELDS, "content_id"],
  start_test: [...COMMON_COMMERCIAL_EVENT_FIELDS],
  start_attempt: ["slug", "test_slug", "scaleCode", "scale_code", "attemptIdMasked", "attempt_id", "form_code", "entry_surface", "source_page_type", "target_action", "landing_path", "locale", ...COMMON_BIG5_FIELDS, ...COMMON_SEO_CTA_ATTRIBUTION_FIELDS, ...COMMON_CONVERSION_FIELDS],
  complete_test: [...COMMON_COMMERCIAL_EVENT_FIELDS],
  submit_attempt: ["slug", "test_slug", "scale_code", "attemptIdMasked", "attempt_id", "answered_count", "durationMs", "duration_ms", "duration_bucket", "form_code", "locale", ...COMMON_BIG5_FIELDS, ...COMMON_SEO_CTA_ATTRIBUTION_FIELDS, ...COMMON_CONVERSION_FIELDS],
  view_result: ["attemptIdMasked", "attempt_id", "locked", "typeCode", "identity", "variantKey", "variantKeys", "sceneFingerprint", "boundaryFlags", "axisBands", "packId", "engineVersion", "userState", "feedbackSentiment", "feedbackCoverage", "actionCompletionTendency", "lastDeepReadSection", "currentIntentCluster", "primaryFocusKey", "secondaryFocusKeys", "orderedSectionKeys", "orderedRecommendationKeys", "orderedActionKeys", "recommendationPriorityKeys", "actionPriorityKeys", "readingFocusKey", "actionFocusKey", "ctaPriorityKeys", "carryoverFocusKey", "carryoverReason", "recommendedResumeKeys", "carryoverSceneKeys", "carryoverActionKeys", "memoryContractVersion", "memoryFingerprint", "memoryScope", "memoryState", "memoryProgressionState", "sectionHistoryKeys", "behaviorDeltaKeys", "dominantInterestKeys", "resumeBiasKeys", "memoryRewriteKeys", "memoryRewriteReason", ...COMMON_MBTI_ADAPTIVE_FIELDS, "journeyContractVersion", "journeyFingerprint", "journeyScope", "journeyState", "progressState", "completedActionKeys", "recommendedNextPulseKeys", "revisitReorderReason", "pulseState", "pulsePromptKeys", "form_code", "locale", "result_type", "top_code", ...COMMON_BIG5_FIELDS, ...COMMON_CLINICAL_REPORT_FIELDS, ...COMMON_RIASEC_TRUSTED_RESULT_FIELDS, ...COMMON_SEO_CTA_ATTRIBUTION_FIELDS, ...COMMON_CONVERSION_FIELDS],
  return_public_content: ["locale", "route_family", "page_type", "canonical_url", "current_path", "url", "source_url"],
  revisit_result: ["attemptIdMasked", "attempt_id", "locked", "typeCode", "identity", "variantKey", "variantKeys", "sceneFingerprint", "boundaryFlags", "axisBands", "packId", "engineVersion", "userState", "feedbackSentiment", "feedbackCoverage", "actionCompletionTendency", "lastDeepReadSection", "currentIntentCluster", "primaryFocusKey", "secondaryFocusKeys", "orderedSectionKeys", "orderedRecommendationKeys", "orderedActionKeys", "recommendationPriorityKeys", "actionPriorityKeys", "readingFocusKey", "actionFocusKey", "ctaPriorityKeys", "carryoverFocusKey", "carryoverReason", "recommendedResumeKeys", "carryoverSceneKeys", "carryoverActionKeys", "memoryContractVersion", "memoryFingerprint", "memoryScope", "memoryState", "memoryProgressionState", "sectionHistoryKeys", "behaviorDeltaKeys", "dominantInterestKeys", "resumeBiasKeys", "memoryRewriteKeys", "memoryRewriteReason", ...COMMON_MBTI_ADAPTIVE_FIELDS, "journeyContractVersion", "journeyFingerprint", "journeyScope", "journeyState", "progressState", "completedActionKeys", "recommendedNextPulseKeys", "revisitReorderReason", "pulseState", "pulsePromptKeys", "form_code", "locale"],
  share_result: ["attemptIdMasked", "attempt_id", "typeCode", "identity", "variantKey", "variantKeys", "sceneFingerprint", "boundaryFlags", "axisBands", "packId", "engineVersion", "userState", "feedbackSentiment", "feedbackCoverage", "actionCompletionTendency", "lastDeepReadSection", "currentIntentCluster", "primaryFocusKey", "secondaryFocusKeys", "orderedSectionKeys", "orderedRecommendationKeys", "orderedActionKeys", "recommendationPriorityKeys", "actionPriorityKeys", "readingFocusKey", "actionFocusKey", "ctaPriorityKeys", "carryoverFocusKey", "carryoverReason", "recommendedResumeKeys", "carryoverSceneKeys", "carryoverActionKeys", "memoryContractVersion", "memoryFingerprint", "memoryScope", "memoryState", "memoryProgressionState", "sectionHistoryKeys", "behaviorDeltaKeys", "dominantInterestKeys", "resumeBiasKeys", "memoryRewriteKeys", "memoryRewriteReason", ...COMMON_MBTI_ADAPTIVE_FIELDS, "journeyContractVersion", "journeyFingerprint", "journeyScope", "journeyState", "progressState", "completedActionKeys", "recommendedNextPulseKeys", "revisitReorderReason", "pulseState", "pulsePromptKeys", "shareMethod", "ctaKey", "ctaRank", "continueTarget", "form_code", "locale"],
  accuracy_feedback: ["attempt_id", "feedback", "sectionKey", "actionKey", "contrastKey", "synthesisKey", "supportingScale", "crossAssessmentVersion", "neighborTypeKeys", "closeCallAxes", "typeCode", "identity", "variantKeys", "sceneFingerprint", "boundaryFlags", "axisBands", "packId", "engineVersion", "userState", "feedbackSentiment", "feedbackCoverage", "actionCompletionTendency", "lastDeepReadSection", "currentIntentCluster", "primaryFocusKey", "secondaryFocusKeys", "orderedSectionKeys", "orderedRecommendationKeys", "orderedActionKeys", "recommendationPriorityKeys", "actionPriorityKeys", "readingFocusKey", "actionFocusKey", "ctaPriorityKeys", "carryoverFocusKey", "carryoverReason", "recommendedResumeKeys", "carryoverSceneKeys", "carryoverActionKeys", "memoryContractVersion", "memoryFingerprint", "memoryScope", "memoryState", "memoryProgressionState", "sectionHistoryKeys", "behaviorDeltaKeys", "dominantInterestKeys", "resumeBiasKeys", "memoryRewriteKeys", "memoryRewriteReason", ...COMMON_MBTI_ADAPTIVE_FIELDS, "journeyContractVersion", "journeyFingerprint", "journeyScope", "journeyState", "progressState", "completedActionKeys", "recommendedNextPulseKeys", "revisitReorderReason", "pulseState", "pulsePromptKeys", "displayOrder", "isPrimaryFocus", "locale"],
  view_paywall: ["attemptIdMasked", "sku", "priceShown", "locale"],
  click_deep_report: [...COMMON_COMMERCIAL_EVENT_FIELDS],
  click_unlock: ["attemptIdMasked", "attempt_id", "sku", "priceShown", "typeCode", "identity", "variantKey", "variantKeys", "sceneFingerprint", "boundaryFlags", "axisBands", "packId", "engineVersion", "userState", "feedbackSentiment", "feedbackCoverage", "actionCompletionTendency", "lastDeepReadSection", "currentIntentCluster", "primaryFocusKey", "secondaryFocusKeys", "orderedSectionKeys", "orderedRecommendationKeys", "orderedActionKeys", "recommendationPriorityKeys", "actionPriorityKeys", "readingFocusKey", "actionFocusKey", "ctaPriorityKeys", "carryoverFocusKey", "carryoverReason", "recommendedResumeKeys", "carryoverSceneKeys", "carryoverActionKeys", "memoryContractVersion", "memoryFingerprint", "memoryScope", "memoryState", "memoryProgressionState", "sectionHistoryKeys", "behaviorDeltaKeys", "dominantInterestKeys", "resumeBiasKeys", "memoryRewriteKeys", "memoryRewriteReason", ...COMMON_MBTI_ADAPTIVE_FIELDS, "ctaKey", "ctaRank", "form_code", "locale", ...COMMON_SEO_CTA_ATTRIBUTION_FIELDS, ...COMMON_CONVERSION_FIELDS],
  begin_checkout: [...COMMON_COMMERCIAL_EVENT_FIELDS],
  create_order: ["attemptIdMasked", "attempt_id", "orderNoMasked", "order_no", "orderNo", "order_id", "transaction_id", "sku", "price", "value", "currency", "typeCode", "identity", "variantKey", "variantKeys", "sceneFingerprint", "boundaryFlags", "axisBands", "packId", "engineVersion", "userState", "feedbackSentiment", "feedbackCoverage", "actionCompletionTendency", "lastDeepReadSection", "currentIntentCluster", "primaryFocusKey", "secondaryFocusKeys", "orderedSectionKeys", "orderedRecommendationKeys", "orderedActionKeys", "recommendationPriorityKeys", "actionPriorityKeys", "readingFocusKey", "actionFocusKey", "ctaPriorityKeys", "carryoverFocusKey", "carryoverReason", "recommendedResumeKeys", "carryoverSceneKeys", "carryoverActionKeys", "memoryContractVersion", "memoryFingerprint", "memoryScope", "memoryState", "memoryProgressionState", "sectionHistoryKeys", "behaviorDeltaKeys", "dominantInterestKeys", "resumeBiasKeys", "memoryRewriteKeys", "memoryRewriteReason", ...COMMON_MBTI_ADAPTIVE_FIELDS, "ctaKey", "ctaRank", "form_code", "locale", ...COMMON_BIG5_FIELDS, ...COMMON_CLINICAL_REPORT_FIELDS, ...COMMON_SEO_CTA_ATTRIBUTION_FIELDS, ...COMMON_CONVERSION_FIELDS],
  payment_confirmed: ["orderNoMasked", "attemptIdMasked", "provider", "form_code", "locale"],
  payment_failed: ["orderNoMasked", "attemptIdMasked", "reason", "provider", "form_code", "locale"],
  abandoned_paywall: ["attemptIdMasked", "locked", "stayMs", "locale"],
  purchase_success: [...COMMON_COMMERCIAL_EVENT_FIELDS],
  report_unlock: [...COMMON_COMMERCIAL_EVENT_FIELDS],
  report_ready: [...COMMON_COMMERCIAL_EVENT_FIELDS, "phase", "stage_detail", "locked"],
  continue_exploration: [...CONTINUE_EXPLORATION_FIELDS],
  private_url_seen: [
    "event_version",
    "event_time",
    "locale",
    "route_family",
    "page_type",
    "source_path",
    "canonical_url",
    "detection_source",
    "severity",
    "evidence_surface",
  ],

  landing_view: ["slug", "test_slug", "form_code", "entry_surface", "source_page_type", "target_action", "landing_path", "locale", ...COMMON_BIG5_FIELDS],
  mbti_landing_cta_click: ["form_code", "landing_path", "locale", "target_action", "traffic_quality", "utm_source", "utm_medium"],
  start_click: ["slug", "test_slug", "form_code", "entry_surface", "source_page_type", "target_action", "landing_path", "locale", "disclaimer_version", "disclaimer_hash", ...COMMON_BIG5_FIELDS],
  question_answer: ["attempt_id", "question_id", "question_no", "answered_count", "locale", ...COMMON_BIG5_FIELDS],
  submit_click: ["attempt_id", "answered_count", "duration_ms", "locale", ...COMMON_BIG5_FIELDS],
  report_view_free: ["attempt_id", "locale", ...COMMON_BIG5_FIELDS],
  paywall_view: ["attempt_id", "offers_count", "locale", ...COMMON_BIG5_FIELDS],
  checkout_start: ["attempt_id", "order_no", "price", "value", "currency", "locale", ...COMMON_BIG5_FIELDS, ...COMMON_CONVERSION_FIELDS],
  purchase: ["attemptIdMasked", "orderNoMasked", "sku", "value", "currency", "payment_provider", "locale"],
  pay_success: ["attempt_id", "order_no", "orderNo", "order_id", "transaction_id", "amount", "value", "price", "currency", "locale", ...COMMON_BIG5_FIELDS, ...COMMON_CONVERSION_FIELDS],
  unlock_success: ["attempt_id", "order_no", "locale", ...COMMON_BIG5_FIELDS],
  report_loaded: ["attemptIdMasked", "scale_code", "form_code", "locale", "phase", "stage_detail", "locked"],
  pdf_download: ["attempt_id", "pdf_variant", "locale", ...COMMON_BIG5_FIELDS],
  retake_blocked: ["reason", "retry_after_seconds", "locale", ...COMMON_BIG5_FIELDS],
  clinical_start: ["scale_code", "locale"],
  clinical_submit: ["scale_code", "duration_bucket", "locale"],
  clinical_report_view: [...COMMON_CLINICAL_REPORT_FIELDS],
  clinical_paywall_view: [...COMMON_CLINICAL_REPORT_FIELDS],
  clinical_checkout_start: [...COMMON_CLINICAL_REPORT_FIELDS],
  clinical_unlock_success: [...COMMON_CLINICAL_REPORT_FIELDS],
  clinical_crisis_view: ["scale_code", "crisis_alert", "quality_level", "locale"],
  clinical_crisis_resource_action: ["scale_code", "action", "locale"],
  ui_card_impression: ["slug", "scale_code", "visual_kind", "attempt_id", "sectionKey", "sceneKey", "styleKey", "actionKey", "actionRank", "recommendationKey", "recommendationRank", "variantKey", "contrastKey", "synthesisKey", "supportingScale", "supportingScales", "crossAssessmentVersion", "neighborTypeKeys", "closeCallAxes", "variantKeys", "sceneFingerprint", "boundaryFlags", "axisBands", "overviewVariantKey", "typeCode", "identity", "packId", "engineVersion", "userState", "feedbackSentiment", "feedbackCoverage", "actionCompletionTendency", "lastDeepReadSection", "currentIntentCluster", "primaryFocusKey", "secondaryFocusKeys", "orderedSectionKeys", "orderedRecommendationKeys", "orderedActionKeys", "recommendationPriorityKeys", "actionPriorityKeys", "readingFocusKey", "actionFocusKey", "ctaPriorityKeys", "carryoverFocusKey", "carryoverReason", "recommendedResumeKeys", "carryoverSceneKeys", "carryoverActionKeys", "memoryContractVersion", "memoryFingerprint", "memoryScope", "memoryState", "memoryProgressionState", "sectionHistoryKeys", "behaviorDeltaKeys", "dominantInterestKeys", "resumeBiasKeys", "memoryRewriteKeys", "memoryRewriteReason", ...COMMON_MBTI_ADAPTIVE_FIELDS, "journeyContractVersion", "journeyFingerprint", "journeyScope", "journeyState", "progressState", "completedActionKeys", "recommendedNextPulseKeys", "revisitReorderReason", "pulseContractVersion", "pulseState", "pulsePromptKeys", "dyadicActionFocusKey", "completedDyadicActionKeys", "recommendedNextDyadicPulseKeys", "displayOrder", "isPrimaryFocus", "ctaKey", "ctaRank", "continueTarget", "entrySurface", "attributionScope", "publicSummaryFingerprint", "discoverabilityKeys", "relationshipIndexVersion", "relationshipIndexFingerprint", "indexScope", "relationshipScope", "relationshipFingerprint", "relationshipContractVersion", "subjectJoinMode", "participantRole", "accessState", "consentScope", "consentState", "consentFingerprint", "consentArtifactVersion", "consentRefreshRequired", "privateRelationshipAccessVersion", "revocationState", "expiryState", "graphScope", "graphFingerprint", "graphContractVersion", "embedSurfaceKey", "embedFingerprint", "widgetScope", "widgetContractVersion", "hostMode", "slotKey", "sizePreset", "readScope", "subjectScope", "form_code", "locale"],
  ui_card_interaction: ["slug", "scale_code", "visual_kind", "interaction", "attempt_id", "sectionKey", "sceneKey", "styleKey", "actionKey", "actionRank", "recommendationKey", "recommendationRank", "variantKey", "contrastKey", "synthesisKey", "supportingScale", "supportingScales", "crossAssessmentVersion", "neighborTypeKeys", "closeCallAxes", "variantKeys", "sceneFingerprint", "boundaryFlags", "axisBands", "overviewVariantKey", "typeCode", "identity", "packId", "engineVersion", "userState", "feedbackSentiment", "feedbackCoverage", "actionCompletionTendency", "lastDeepReadSection", "currentIntentCluster", "primaryFocusKey", "secondaryFocusKeys", "orderedSectionKeys", "orderedRecommendationKeys", "orderedActionKeys", "recommendationPriorityKeys", "actionPriorityKeys", "readingFocusKey", "actionFocusKey", "ctaPriorityKeys", "carryoverFocusKey", "carryoverReason", "recommendedResumeKeys", "carryoverSceneKeys", "carryoverActionKeys", "memoryContractVersion", "memoryFingerprint", "memoryScope", "memoryState", "memoryProgressionState", "sectionHistoryKeys", "behaviorDeltaKeys", "dominantInterestKeys", "resumeBiasKeys", "memoryRewriteKeys", "memoryRewriteReason", ...COMMON_MBTI_ADAPTIVE_FIELDS, "journeyContractVersion", "journeyFingerprint", "journeyScope", "journeyState", "progressState", "completedActionKeys", "recommendedNextPulseKeys", "revisitReorderReason", "pulseContractVersion", "pulseState", "pulsePromptKeys", "dyadicActionFocusKey", "completedDyadicActionKeys", "recommendedNextDyadicPulseKeys", "displayOrder", "isPrimaryFocus", "ctaKey", "ctaRank", "continueTarget", "entrySurface", "attributionScope", "publicSummaryFingerprint", "discoverabilityKeys", "relationshipIndexVersion", "relationshipIndexFingerprint", "indexScope", "relationshipScope", "relationshipFingerprint", "relationshipContractVersion", "subjectJoinMode", "participantRole", "accessState", "consentScope", "consentState", "consentFingerprint", "consentArtifactVersion", "consentRefreshRequired", "privateRelationshipAccessVersion", "revocationState", "expiryState", "graphScope", "graphFingerprint", "graphContractVersion", "embedSurfaceKey", "embedFingerprint", "widgetScope", "widgetContractVersion", "hostMode", "slotKey", "sizePreset", "readScope", "subjectScope", "form_code", "locale"],
  ui_quiz_milestone: ["scale_code", "milestone", "duration_bucket", "locale"],
  ui_report_loading_phase: ["scale_code", "phase", "stage_detail", "locked", "variant", "form_code", "locale"],
  invite_cta_shown: [...COMMON_INVITE_UNLOCK_FIELDS],
  invite_link_copied: [...COMMON_INVITE_UNLOCK_FIELDS],
  invite_link_opened: [...COMMON_INVITE_UNLOCK_FIELDS],
  invite_progress_viewed: [...COMMON_INVITE_UNLOCK_FIELDS],
  result_revisit_after_invite: [...COMMON_INVITE_UNLOCK_FIELDS],
  invite_staged_summary_viewed: [...COMMON_INVITE_UNLOCK_FIELDS],
  invite_create_start: [...COMMON_INVITE_UNLOCK_FIELDS, "has_invite"],
  invite_create_success: [...COMMON_INVITE_UNLOCK_FIELDS, "has_invite"],
  invite_create_failed: [...COMMON_INVITE_UNLOCK_FIELDS, "has_invite", "reason"],
  invite_share_or_copy: [...COMMON_INVITE_UNLOCK_FIELDS, "action"],
  invite_progress_advanced: [
    ...COMMON_INVITE_UNLOCK_FIELDS,
    "previous_completed_invitees",
    "previous_required_invitees",
    "previous_unlock_stage",
    "previous_unlock_source",
    "reason",
  ],
  career_center_view: ["locale"],
  career_recommendation_view: ["locale"],
  career_recommendation_click: ["locale", "job_slug", "rank", "score"],
  career_landing_view: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_job_index_view: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_job_detail_view: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_family_hub_view: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_recommendation_index_view: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_recommendation_detail_view: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_job_search_submit: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_job_search_result_click: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_job_index_result_click: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_family_hub_child_click: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_job_detail_cta_click: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_compare_entered: [...COMMON_CAREER_ATTRIBUTION_FIELDS, "tool_run_id"],
  career_compare_succeeded: [...COMMON_CAREER_ATTRIBUTION_FIELDS, "tool_run_id"],
  career_worksheet_entered: [...COMMON_CAREER_ATTRIBUTION_FIELDS, "tool_run_id"],
  career_worksheet_started: [...COMMON_CAREER_ATTRIBUTION_FIELDS, "tool_run_id"],
  career_worksheet_output_requested: [...COMMON_CAREER_ATTRIBUTION_FIELDS, "tool_run_id", "output_format"],
  career_worksheet_copy_succeeded: [...COMMON_CAREER_ATTRIBUTION_FIELDS, "tool_run_id", "output_format"],
  career_worksheet_download_requested: [...COMMON_CAREER_ATTRIBUTION_FIELDS, "tool_run_id", "output_format"],
  career_worksheet_print_requested: [...COMMON_CAREER_ATTRIBUTION_FIELDS, "tool_run_id", "output_format"],
  career_shortlist_add: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_feedback_submit: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_support_link_click: [...COMMON_CAREER_ATTRIBUTION_FIELDS, "resource_key"],
  career_recommendation_result_click: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_recommendation_matched_job_click: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_transition_preview_view: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_transition_preview_target_click: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_alias_resolution_submit: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_alias_resolution_target_click: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_alias_resolution_no_result: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_ready_surface_exposed: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_blocked_surface_exposed: [...COMMON_CAREER_ATTRIBUTION_FIELDS],
  career_claim_blocked_surface_exposed: [...COMMON_CAREER_ATTRIBUTION_FIELDS, "blocked_claim_kind"],
  riasec_result_view: [...COMMON_RIASEC_TRUSTED_RESULT_FIELDS],
  riasec_share_view: [...COMMON_RIASEC_TRUSTED_RESULT_FIELDS],
  riasec_pdf_view: [...COMMON_RIASEC_TRUSTED_RESULT_FIELDS, "pdf_variant"],
  riasec_activity_explorer_view: [...COMMON_RIASEC_TRUSTED_RESULT_FIELDS],
  riasec_feedback_overlay_view: [...COMMON_RIASEC_TRUSTED_RESULT_FIELDS],
  questions_load_failure: ["scale_code", "stage", "stage_detail", "status_group", "status_code", "error_code", "request_id", "route", "form_code", "locale"],
  submit_failure: ["scale_code", "stage", "stage_detail", "status_group", "status_code", "error_code", "request_id", "route", "form_code", "locale"],
  report_load_failure: ["scale_code", "stage", "stage_detail", "status_group", "status_code", "error_code", "request_id", "route", "form_code", "locale"],
  result_load_failure: ["scale_code", "stage", "stage_detail", "status_group", "status_code", "error_code", "request_id", "route", "form_code", "locale"],
  result_generation_timeout: ["scale_code", "route", "locale"],
  result_generation_recheck: ["scale_code", "route", "locale"],
  result_generation_recovery_succeeded: ["scale_code", "route", "locale"],
  result_generation_final_failure: ["scale_code", "route", "locale"],
};

const CAREER_ATTRIBUTION_EVENTS = [
  TRACKING_EVENTS.CAREER_COMPARE_ENTERED,
  TRACKING_EVENTS.CAREER_COMPARE_SUCCEEDED,
  TRACKING_EVENTS.CAREER_WORKSHEET_ENTERED,
  TRACKING_EVENTS.CAREER_WORKSHEET_STARTED,
  TRACKING_EVENTS.CAREER_WORKSHEET_OUTPUT_REQUESTED,
  TRACKING_EVENTS.CAREER_WORKSHEET_COPY_SUCCEEDED,
  TRACKING_EVENTS.CAREER_WORKSHEET_DOWNLOAD_REQUESTED,
  TRACKING_EVENTS.CAREER_WORKSHEET_PRINT_REQUESTED,
  TRACKING_EVENTS.CAREER_LANDING_VIEW,
  TRACKING_EVENTS.CAREER_JOB_INDEX_VIEW,
  TRACKING_EVENTS.CAREER_JOB_DETAIL_VIEW,
  TRACKING_EVENTS.CAREER_FAMILY_HUB_VIEW,
  TRACKING_EVENTS.CAREER_RECOMMENDATION_INDEX_VIEW,
  TRACKING_EVENTS.CAREER_RECOMMENDATION_DETAIL_VIEW,
  TRACKING_EVENTS.CAREER_JOB_SEARCH_SUBMIT,
  TRACKING_EVENTS.CAREER_JOB_SEARCH_RESULT_CLICK,
  TRACKING_EVENTS.CAREER_JOB_INDEX_RESULT_CLICK,
  TRACKING_EVENTS.CAREER_FAMILY_HUB_CHILD_CLICK,
  TRACKING_EVENTS.CAREER_JOB_DETAIL_CTA_CLICK,
  TRACKING_EVENTS.CAREER_SHORTLIST_ADD,
  TRACKING_EVENTS.CAREER_FEEDBACK_SUBMIT,
  TRACKING_EVENTS.CAREER_SUPPORT_LINK_CLICK,
  TRACKING_EVENTS.CAREER_RECOMMENDATION_RESULT_CLICK,
  TRACKING_EVENTS.CAREER_RECOMMENDATION_MATCHED_JOB_CLICK,
  TRACKING_EVENTS.CAREER_TRANSITION_PREVIEW_VIEW,
  TRACKING_EVENTS.CAREER_TRANSITION_PREVIEW_TARGET_CLICK,
  TRACKING_EVENTS.CAREER_ALIAS_RESOLUTION_SUBMIT,
  TRACKING_EVENTS.CAREER_ALIAS_RESOLUTION_TARGET_CLICK,
  TRACKING_EVENTS.CAREER_ALIAS_RESOLUTION_NO_RESULT,
  TRACKING_EVENTS.CAREER_READY_SURFACE_EXPOSED,
  TRACKING_EVENTS.CAREER_BLOCKED_SURFACE_EXPOSED,
  TRACKING_EVENTS.CAREER_CLAIM_BLOCKED_SURFACE_EXPOSED,
] as const satisfies readonly TrackingEventName[];

export type CareerTrackingEventName = (typeof CAREER_ATTRIBUTION_EVENTS)[number];

const FORBIDDEN_FIELD_PATTERNS = [
  /^answers?($|_)/,
  /^reports?($|_)/,
  /^raw_(order|result|attempt|payment|transaction|checkout)/,
  /^private_?url$/,
  /^full_(result|order|payment)_url$/,
  /^id_?card$/,
  /^phone$/,
  /^name$/,
  /email/,
  /cookie/,
  /token/,
  /authorization/,
  /bearer/,
  /payment_?id/,
  /provider_?event/,
  /raw_?payload/,
  /payment_?payload/,
  /^fm_/,
  /checkout_?url/,
  /recovery/,
  /report_?url/,
  /resume/,
];

const STANDARD_COMMERCIAL_FORBIDDEN_FIELD_PATTERNS = [
  /^session_?id$/,
];

const RIASEC_RESULT_CODE_FIELDS = new Set(["result_type", "top_code", "typeCode", "identity"]);

function sanitizeString(value: string): string {
  return value.slice(0, 256);
}

function isLikelyEmailPayloadValue(value: unknown): boolean {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function sanitizeValue(key: string, value: unknown): string | number | boolean | null {
  if (isSensitiveTrackingIdentifierField(key)) {
    return maskTrackingIdentifier(value);
  }

  if (typeof value === "string") {
    const safeValue = isUrlValuedTrackingField(key) || value.includes("?") ? sanitizeAnalyticsTrackingUrl(value) : value;
    return sanitizeString(safeValue ?? "");
  }
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (typeof value === "boolean") return value;
  if (value === null) return null;
  return sanitizeString(String(value));
}

function sanitizeSeoConversionSessionId(value: unknown): string | null {
  return normalizeSeoConversionSessionId(value) ?? null;
}

function isRiasecResultCodeField(payload: Record<string, unknown>, key: string): boolean {
  const scaleCode = typeof payload.scale_code === "string" ? payload.scale_code.trim().toUpperCase() : "";
  return scaleCode === "RIASEC" && RIASEC_RESULT_CODE_FIELDS.has(key);
}

export function isTrackingEvent(eventName: string): eventName is TrackingEventName {
  return Object.values(TRACKING_EVENTS).includes(eventName as TrackingEventName);
}

export function isCareerAttributionEvent(eventName: string): eventName is CareerTrackingEventName {
  return CAREER_ATTRIBUTION_EVENTS.includes(eventName as CareerTrackingEventName);
}

export function filterTrackingPayload(
  eventName: TrackingEventName,
  payload: Record<string, unknown>
): Record<string, string | number | boolean | null> {
  const allowed = eventName === TRACKING_EVENTS.CONTINUE_EXPLORATION
    ? [...CONTINUE_EXPLORATION_FIELDS]
    : [
        ...EVENT_FIELD_WHITELIST[eventName],
        ...TRACKING_ATTRIBUTION_FIELDS,
        ...SEARCH_INTELLIGENCE_TRACKING_FIELDS,
      ];

  return allowed.reduce<Record<string, string | number | boolean | null>>((acc, key) => {
    if (eventName === TRACKING_EVENTS.ARTICLE_TO_TEST_CLICK && key === "content_id" &&
        !/^[1-9]\d{0,14}$/.test(String(payload[key]))) return acc;
    const normalizedKey = key.toLowerCase();
    const isSafeSeoSessionId =
      normalizedKey === "session_id" &&
      isSeoConversionFunnelEvent(eventName) &&
      eventName !== TRACKING_EVENTS.RETURN_PUBLIC_CONTENT &&
      sanitizeSeoConversionSessionId(payload[key]) !== null;
    const forbidden =
      FORBIDDEN_FIELD_PATTERNS.some((pattern) => pattern.test(normalizedKey)) ||
      (STANDARD_COMMERCIAL_EVENTS.includes(eventName as StandardCommercialEventName) &&
        !isSafeSeoSessionId &&
        STANDARD_COMMERCIAL_FORBIDDEN_FIELD_PATTERNS.some((pattern) => pattern.test(normalizedKey)));
    if (forbidden) return acc;
    if (isRiasecResultCodeField(payload, key)) return acc;
    if (
      eventName === TRACKING_EVENTS.CONTINUE_EXPLORATION &&
      key === "action_category" &&
      !Object.values(CONTINUE_EXPLORATION_ACTION_CATEGORIES).includes(
        payload[key] as ContinueExplorationActionCategory
      )
    ) {
      return acc;
    }

    if (Object.prototype.hasOwnProperty.call(payload, key)) {
      if (isLikelyEmailPayloadValue(payload[key])) return acc;
      if (normalizedKey === "session_id") {
        const sessionId = sanitizeSeoConversionSessionId(payload[key]);
        if (!sessionId) return acc;
        acc[key] = sessionId;
        return acc;
      }
      acc[key] = sanitizeValue(key, payload[key]);
    }

    return acc;
  }, {});
}
