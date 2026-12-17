import React from "react";
import { Composition } from "remotion";
import { EpisodeFullComposition, SceneComposition, SceneDef } from "./SceneComp";
import scenesData from "./scenesData.json";

export const RemotionRoot: React.FC = () => {
  const scenes = scenesData.scenes as SceneDef[];
  return (
    <>
      <Composition
        id="EpisodeFull"
        component={EpisodeFullComposition}
        durationInFrames={scenesData.totalFrames}
        fps={scenesData.fps}
        width={1920}
        height={1080}
      />
      {scenes.map((sc) => (
        <Composition
          key={sc.scene}
          id={sc.scene}
          component={SceneComposition}
          durationInFrames={sc.durationInFrames}
          fps={scenesData.fps}
          width={1920}
          height={1080}
          defaultProps={{ sceneId: sc.scene }}
        />
      ))}
    </>
  );
};
