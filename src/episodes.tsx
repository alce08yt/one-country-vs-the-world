import React from 'react';
import {Fight} from './fight1';
import * as E1 from './scenes';
/* one entry per episode: every scene gets u = seconds since it started, and the episode data */
export const SCENES:Record<number,Record<'Setup'|'F1'|'F2'|'F3'|'F4'|'End',React.FC<{u:number;ep:any}>>>={
 1:{Setup:E1.Setup,F1:({u,ep})=><Fight t={u+ep.fights[0]-ep.shift1} f={ep.fight}/>,F2:E1.Fight2,F3:E1.Fight3,F4:E1.Fight4,End:E1.End},
};
