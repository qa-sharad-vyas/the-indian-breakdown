import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BRAND } from "./Brand";
import { BrollBeat } from "./BrollBeat";
import {
  AmitFullLedgerScene,
  AmitStage1EmisScene,
  AmitStage2TotalScene,
  CashFlowVsSalaryScene,
  ChapterSlateScene,
  HookCountdownScene,
  InflationNov2026Scene,
  PlfsSalaryScene,
  PurchasingPowerScene,
  TitleStingScene,
} from "./GraphicsScenesA";
import {
  BillingCycleScene,
  CreditCardIllusionScene,
  EmiCalendarScene,
  FinalComparisonScene,
  FinalWaterfallScene,
  HcesConsumptionScene,
  LifestyleStaircaseScene,
  OutroBrandScene,
  OutroPromptScene,
  RbiDebtDonutScene,
  RealityPillarsScene,
} from "./GraphicsScenesB";
import scenesData from "./scenesData.json";

export interface BeatDef {
  id: string;
  visual: string;
  motion: string;
  overlay: string;
  fromFrame: number;
  durationInFrames: number;
  globalStartFrame: number;
  durationSeconds: number;
}

export interface SceneDef {
  scene: string;
  title: string;
  fictionalOverlay: boolean;
  startFrame: number;
  durationInFrames: number;
  beats: BeatDef[];
}

const renderBeat = (beat: BeatDef, isFirstGlobal: boolean, isLastGlobal: boolean): React.ReactNode => {
  const { visual, motion, overlay, durationInFrames } = beat;
  if (visual.startsWith("graphic:")) {
    const key = visual.slice("graphic:".length);
    switch (key) {
      case "hook_countdown":
        return <HookCountdownScene />;
      case "title_sting":
        return <TitleStingScene />;
      case "ch02_title":
        return <ChapterSlateScene />;
      case "plfs_salary":
        return <PlfsSalaryScene />;
      case "cashflow_vs_salary":
        return <CashFlowVsSalaryScene />;
      case "amit_stage1":
        return <AmitStage1EmisScene />;
      case "amit_stage2":
        return <AmitStage2TotalScene />;
      case "amit_ledger":
        return <AmitFullLedgerScene />;
      case "inflation_nov2026":
        return <InflationNov2026Scene />;
      case "purchasing_power":
        return <PurchasingPowerScene />;
      case "rbi_debt_donut":
        return <RbiDebtDonutScene />;
      case "emi_calendar":
        return <EmiCalendarScene />;
      case "lifestyle_staircase":
        return <LifestyleStaircaseScene />;
      case "credit_card_illusion":
        return <CreditCardIllusionScene />;
      case "billing_cycle":
        return <BillingCycleScene />;
      case "hces_consumption":
        return <HcesConsumptionScene />;
      case "reality_pillars":
        return <RealityPillarsScene />;
      case "final_waterfall":
        return <FinalWaterfallScene />;
      case "final_comparison":
        return <FinalComparisonScene />;
      case "outro_prompt":
        return <OutroPromptScene />;
      case "outro_brand":
        return <OutroBrandScene durationInFrames={durationInFrames} />;
      default:
        return <TitleStingScene />;
    }
  }

  return (
    <BrollBeat
      visual={visual}
      motion={motion}
      overlay={overlay}
      durationInFrames={durationInFrames}
      isFirst={isFirstGlobal}
      isLast={isLastGlobal}
    />
  );
};

export const SceneComposition: React.FC<{ sceneId: string }> = ({ sceneId }) => {
  const scenes = scenesData.scenes as SceneDef[];
  const sc = scenes.find((s) => s.scene === sceneId);
  if (!sc) return <AbsoluteFill style={{ backgroundColor: BRAND.navy }} />;

  const isFirstScene = sc.scene === "SC01";
  const isLastScene = sc.scene === "SC10";

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy }}>
      {sc.beats.map((b, idx) => (
        <Sequence key={b.id} from={b.fromFrame} durationInFrames={b.durationInFrames}>
          {renderBeat(
            b,
            isFirstScene && idx === 0,
            isLastScene && idx === sc.beats.length - 1
          )}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const EpisodeFullComposition: React.FC = () => {
  const scenes = scenesData.scenes as SceneDef[];
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy }}>
      {scenes.map((sc) => (
        <Sequence key={sc.scene} from={sc.startFrame} durationInFrames={sc.durationInFrames}>
          <SceneComposition sceneId={sc.scene} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
