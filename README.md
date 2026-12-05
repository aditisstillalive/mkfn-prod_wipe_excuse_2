# mkfn-prod_wipe_excuse_2

[![bounty](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/aditisstillalive/mkfn-prod_wipe_excuse_2/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/aditisstillalive/mkfn-prod_wipe_excuse_2/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

My entry for the make.fun bounty **The Excuse You Blurt Out After Wiping Production**: one line of up to 140 characters, the excuse a developer gives the instant the production database is gone.

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (`/output/entry.txt` in the grader). It checks the length first and uses no network.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

License: MIT.
