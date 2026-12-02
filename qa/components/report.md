# Component Verification Report — http://127.0.0.1:4417

2026-12-01T21:48 · 8 component instances across 7 routes · 2 with issues

- States contact sheets: `sheets/components-states-1.jpg`, `sheets/components-states-2.jpg`


| route | component | slot | size (px) | radius | gap | type | hover diff | status | issues |
|---|---|---|---|---|---|---|---|---|---|
| / | field-strip | field-strip | 1440×480 | 0px | normal | 11px/16.5px | none | PASS | — |
| / | safari-panels | safari-panels | 1376×702 | 0px | 12px | 16px/24px | none | FAIL | clipped children (4: a.group.absolute, a.group.absolute, a.group.absolute, a.group.absolute) |
| /about | journal-statement | journal-statement | 875×424 | 0px | normal | 52.64px/58.9568px | — | PASS | — |
| /kenya | sunrise-reveal | sunrise-reveal | 1440×1530 | 0px | normal | 36px/40px | none | PASS | — |
| /destinations | park-index | park-index | 1344×1033 | 0px | 64px | 16px/24px | — | PASS | — |
| /destinations/masai-mara | park-prints | park-prints | 901×1296 | 0px | 0px 32px | 16px/24px | — | PASS | — |
| /safari/3-day-masai-mara-budget | route-trace | route-trace | 880×739 | 0px | normal | 16px/24px | — | FAIL | icon-text vertical offset 15px (>2.5px) |
| /contact | desk-card | desk-card | 805×702 | 32px | 40px | 12px/16px | color, borderColor | PASS | — |

