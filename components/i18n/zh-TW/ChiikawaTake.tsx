"use client";

import { QuestionnaireClient } from "@/components/questionnaires/QuestionnaireClient";
import { QuestionnaireTakeSession } from "@/components/questionnaires/QuestionnaireTakeSession";
import { TraditionalQuestionnaireCopy } from "@/components/questionnaires/TraditionalQuestionnaireCopy";
import { traditionalChiikawaTakeQuiz as quiz, traditionalUi as ui } from "@/lib/i18n/zh-TW/chiikawa";
import { TRADITIONAL_QUIZ_PATH } from "@/lib/i18n/traditionalRoutes";

const landing = `/zh-TW${TRADITIONAL_QUIZ_PATH}`;

export function ChiikawaTake() {
  return <TraditionalQuestionnaireCopy>
    <QuestionnaireTakeSession title={quiz.title.zh} minutes={quiz.minutes} locale="zh" landing={landing} autoAdvance={false}>
      <QuestionnaireClient quiz={quiz} locale="zh" startOnEntry
        localizedNotes={{ answer: ui.privacy["zh-TW"], result: ui.resultNote["zh-TW"] }} />
    </QuestionnaireTakeSession>
  </TraditionalQuestionnaireCopy>;
}
