import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';
import { HelpTopic } from '../help-content';

interface HelpTopicDetailProps {
  topic: HelpTopic;
  onBack: () => void;
  onAction: (topic: HelpTopic) => void;
}

export const HelpTopicDetail: React.FC<HelpTopicDetailProps> = ({
  topic,
  onBack,
  onAction,
}) => (
  <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs text-slate-800 dark:text-slate-200">
    <button
      type="button"
      onClick={onBack}
      className="inline-flex items-center gap-1 text-xs font-bold text-[#1B5E91] dark:text-sky-300 hover:underline"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      Volver a la lista de temas
    </button>

    <div>
      <span className="inline-block rounded bg-[#DCEAF7] dark:bg-slate-800 text-[#1B5E91] dark:text-sky-300 border border-[#9CC2E5] dark:border-slate-700 px-2 py-0.5 text-[10px] font-extrabold uppercase">
        {topic.category}
      </span>
      <h4 className="mt-1.5 text-sm font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
        {topic.question}
      </h4>
    </div>

    <div className="rounded border-l-4 border-[#1B5E91] bg-blue-50/60 dark:bg-slate-800/60 p-2.5 text-xs text-slate-700 dark:text-slate-300">
      {topic.summary}
    </div>

    <div className="space-y-2">
      <h5 className="font-extrabold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        Procedimiento Paso a Paso:
      </h5>
      <ol className="space-y-2 text-xs">
        {topic.steps.map((step, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2 bg-[#F8FAFD] dark:bg-slate-800/40 p-2 rounded border border-slate-200 dark:border-slate-700/60"
          >
            <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-[#1B5E91] text-white font-bold text-[10px]">
              {idx + 1}
            </span>
            <span className="leading-relaxed">{step}</span>
          </li>
        ))}
      </ol>
    </div>

    {topic.tips && topic.tips.length > 0 && (
      <div className="rounded border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-2.5 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2">
        <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-[11px] block">Consejo Práctico:</span>
          {topic.tips.map((tip, idx) => (
            <p key={idx} className="text-[11px]">
              {tip}
            </p>
          ))}
        </div>
      </div>
    )}

    {topic.targetScreen && topic.actionButtonText && (
      <div className="pt-2">
        <button
          type="button"
          onClick={() => onAction(topic)}
          className="w-full flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#1B5E91] to-[#2563EB] text-white py-2 px-3 text-xs font-extrabold shadow hover:from-[#174D77] hover:to-[#1D4ED8] active:scale-[0.98] transition"
        >
          <span>{topic.actionButtonText}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    )}
  </div>
);
