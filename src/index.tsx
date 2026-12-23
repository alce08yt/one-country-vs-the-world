import React from 'react';
import {registerRoot,Composition} from 'remotion';
import ep from '../episodes/ep01/episode.json';
import {VaultTest} from './VaultTest';
import test from '../tests/vault/test.json';
import {Avatar} from './Avatar';
import {Episode,Cover} from './Episode';
registerRoot(()=><><Composition id="Episode" component={Episode as any} width={1080} height={1920} fps={30} durationInFrames={Math.round(ep.duration*30)} defaultProps={{ep}}/><Composition id="Cover" component={Cover as any} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ep}}/><Composition id="VaultTest" component={VaultTest as any} width={1080} height={1920} fps={30} durationInFrames={600} defaultProps={{test}}/><Composition id="Avatar" component={Avatar} width={1080} height={1080} fps={30} durationInFrames={1}/></>);
