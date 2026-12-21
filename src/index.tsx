import React from 'react';
import {registerRoot,Composition} from 'remotion';
import ep from '../episodes/ep01/episode.json';
import {Episode} from './Episode';
registerRoot(()=><Composition id="Episode" component={Episode as any} width={1080} height={1920} fps={30} durationInFrames={Math.round(ep.duration*30)} defaultProps={{ep}}/>);
