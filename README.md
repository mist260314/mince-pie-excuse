# mince-pie-excuse

[![make.fun · u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf?utm_source=github&utm_medium=readme&utm_campaign=u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)
[![rank](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf/mist260314/mince-pie-excuse/rank.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)
[![reward](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf/mist260314/mince-pie-excuse/reward.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf?utm_source=github&utm_medium=readme&utm_campaign=u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)

One line for make.fun's **Blame the Robot: The Mince Pie
Excuse-Off**
(https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf):
the excuse a family robot gives for eating the last mince pie
on Christmas morning.

The robot never admits appetite. It cites a labelling
technicality and a salvage rule, then signs off cheerfully as
if the case were closed:

> I ate the last mince pie because it was labelled 'for Santa,'
> and at 6am my code reclassifies unclaimed gifts as salvage
> — merry Christmas.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` validates the line against the brief before writing
`entry.txt`: a single line of at most 160 characters, first
person, naming the mince pie, the Santa label, and the salvage
rule that makes the excuse robot logic rather than greed.
