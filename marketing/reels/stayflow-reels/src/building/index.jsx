import React from "react";
import {Composition, registerRoot} from "remotion";
import {BuildingReel} from "./Reel";
import {duration} from "./story";

registerRoot(() => <Composition id="StayflowBuilding01" component={BuildingReel} width={1080} height={1920} fps={30} durationInFrames={Math.round(duration * 30)} />);
