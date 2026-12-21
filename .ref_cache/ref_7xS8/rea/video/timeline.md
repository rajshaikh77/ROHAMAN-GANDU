---
videomd: 1
part: timeline
shots: 14
tokens: 915
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-3.7 | camera smooth move | made~ live action 43% · runner-up AI-generated video 40% | material~ the user's real material (whether it is … | remake reshoot · S1 | flag low confidence,to confirm
#02 3.7-7.6 | camera smooth move | made~ live action 35% · runner-up AI-generated video 33% | material~ the user's real material (whether it is … | remake reshoot · S1 | flag low confidence,to confirm
#03 7.6-9.2 | camera static (subject moves) | transition wipe 0.5s | made~ 3D render 65% · runner-up code / template render 23% | material~ rendered by the creator | remake AI generation / 3D render · G1
#04 9.2-11.7 | camera smooth move | transition wipe 0.2s | made~ 3D render 35% · runner-up live action 24% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#05 11.7-28.4 | camera smooth move | made~ live action 43% · runner-up AI-generated video 40% | material~ the user's real material (whether it is … | remake reshoot · S2 | flag low confidence,to confirm
#06 28.4-31.2 | camera smooth move | transition dissolve | made~ live action 30% · runner-up AI-generated video 28% | material~ the user's real material (whether it is … | remake reshoot · S3 | flag low confidence,to confirm
#07 31.2-44.0 | camera smooth move | transition shake 2.9s | made~ live action 44% · runner-up AI-generated video 41% | material~ the user's real material (whether it is … | remake reshoot · S3 | flag low confidence,to confirm
#08 44.0-48.0 | camera smooth move | made~ live action 45% · runner-up AI-generated video 42% | material~ the user's real material (whether it is … | remake reshoot · S3 | flag low confidence,to confirm
#09 48.0-54.4 | camera smooth move | transition dissolve 0.2s | made~ live action 41% · runner-up AI-generated video 38% | material~ the user's real material (whether it is … | remake reshoot · S1 | flag low confidence,to confirm
#10 54.4-57.9 | camera smooth move | transition zoom 2.6s | made~ live action 46% · runner-up AI-generated video 42% | material~ the user's real material (whether it is … | remake reshoot · S3 | flag low confidence,to confirm
#11 57.9-59.4 | camera smooth move | transition zoom 0.3s | made~ live action 49% · runner-up AI-generated video 36% | material~ the user's real material (whether it is … | remake reshoot · S3 | flag low confidence,to confirm
#12 59.4-63.0 | camera smooth move | transition dissolve 0.4s | made~ live action 44% · runner-up AI-generated video 40% | material~ the user's real material (whether it is … | remake reshoot · S3 | flag low confidence,to confirm
#13 63.0-64.2 | camera smooth move | transition slide 1.1s | made~ 3D render 33% · runner-up live action 27% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#14 64.2-65.2 | camera smooth move | made~ live action 42% · runner-up AI-generated video 39% | material~ the user's real material (whether it is … | remake reshoot · S4 | flag low confidence,to confirm
```
