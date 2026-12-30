import React from 'react';
import {Fight} from './fight1';
import * as E1 from './scenes';
import * as E2 from './ep02';
import * as E3 from './ep03';
import * as E4 from './ep04';
import * as E5 from './ep05';
import * as E6 from './ep06';
import * as E7 from './ep07';
import * as E8 from './ep08';
import * as E9 from './ep09';
import * as E10 from './ep10';
import * as E11 from './ep11';
import * as E12 from './ep12';
import * as E13 from './ep13';
/* one entry per episode: every scene gets u = seconds since it started, and the episode data */
export const SCENES:Record<number,Record<'Setup'|'F1'|'F2'|'F3'|'F4'|'End',React.FC<{u:number;ep:any}>>>={
 1:{Setup:E1.Setup,F1:({u,ep})=><Fight t={u+ep.fights[0]-ep.shift1} f={ep.fight}/>,F2:E1.Fight2,F3:E1.Fight3,F4:E1.Fight4,End:E1.End},
 2:{Setup:E2.Setup,F1:E2.F1,F2:E2.F2,F3:E2.F3,F4:E2.F4,End:E2.End},
 3:{Setup:E3.Setup,F1:E3.F1,F2:E3.F2,F3:E3.F3,F4:E3.F4,End:E3.End},
 4:{Setup:E4.Setup,F1:E4.F1,F2:E4.F2,F3:E4.F3,F4:E4.F4,End:E4.End},
 5:{Setup:E5.Setup,F1:E5.F1,F2:E5.F2,F3:E5.F3,F4:E5.F4,End:E5.End},
 6:{Setup:E6.Setup,F1:E6.F1,F2:E6.F2,F3:E6.F3,F4:E6.F4,End:E6.End},
 7:{Setup:E7.Setup,F1:E7.F1,F2:E7.F2,F3:E7.F3,F4:E7.F4,End:E7.End},
 8:{Setup:E8.Setup,F1:E8.F1,F2:E8.F2,F3:E8.F3,F4:E8.F4,End:E8.End},
 9:{Setup:E9.Setup,F1:E9.F1,F2:E9.F2,F3:E9.F3,F4:E9.F4,End:E9.End},
 10:{Setup:E10.Setup,F1:E10.F1,F2:E10.F2,F3:E10.F3,F4:E10.F4S,End:E10.End},
 11:{Setup:E11.Setup,F1:E11.F1,F2:E11.F2,F3:E11.F3,F4:E11.F4,End:E11.End},
 13:{Setup:E13.Setup,F1:E13.F1,F2:E13.F2,F3:E13.F3,F4:E13.F4,End:E13.End},
 12:{Setup:E12.Setup,F1:E12.F1,F2:E12.F2,F3:E12.F3,F4:E12.F4,End:E12.End},
};
