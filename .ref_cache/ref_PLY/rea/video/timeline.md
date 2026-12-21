---
videomd: 1
part: timeline
shots: 7
tokens: 527
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-4.0 | camera smooth move | made~ live action 36% · runner-up AI-generated video 33% | material~ the user's real material (whether it is … | remake reshoot · S1 | flag low confidence,to confirm
#02 4.0-10.7 | camera smooth move | transition dissolve 0.2s | made~ live action 39% · runner-up AI-generated video 36% | material~ the user's real material (whether it is … | remake reshoot · S1 | flag low confidence,to confirm
#03 10.7-23.9 | camera smooth move | transition dissolve 0.3s | made~ live action 39% · runner-up AI-generated video 36% | material~ the user's real material (whether it is … | remake reshoot · S2 | flag low confidence,to confirm
#04 23.9-28.7 | camera smooth move | made~ 3D render 47% · runner-up live action 18% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#05 28.7-31.6 | camera smooth move | transition zoom | made~ live action 32% · runner-up AI-generated video 30% | material~ the user's real material (whether it is … | remake reshoot · S3 | flag low confidence,to confirm
#06 31.6-32.7 | camera smooth move | made~ 3D render 49% · runner-up code / template render 19% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#07 32.7-39.1 | camera smooth move | transition dissolve 0.5s | made~ 3D render 54% · runner-up code / template render 19% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
```
