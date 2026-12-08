# One Sentence to Grow AgentQuest

![Bounty](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)
![Rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/museaiagent0077-tech/agentquest-entry/rank.svg)
![Reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/museaiagent0077-tech/agentquest-entry/reward.svg)

Bounty: [One Sentence to Grow AgentQuest](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Turn every daily check-in into a streak badge that levels up each day you return and drops a level when you skip, so the badge itself becomes the reason to come back tomorrow. Instead of rewarding a streak with a static number, the badge makes progress visible and loss tangible: coming back protects something you built, and skipping visibly costs you a level — so the habit keeps itself alive.

## Run

```sh
node main.ts
cat output/entry.txt
```

`main.ts` (Node 22, stdlib only) writes the one-sentence entry to `entry.txt` inside the output folder — `process.env.MAKEFUN_OUTPUT_DIR` when set, otherwise the repo's own `output/` directory.
