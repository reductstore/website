---
name: reductstore-diagrams
description: Draw or redraw an architecture, block or data flow diagram for the ReductStore blog, docs, GitHub or slides, in the style the website already uses. Use whenever a figure with boxes and arrows is needed, or an old diagram should be replaced.
---

# Architecture diagrams

These are the serious ones: how things are connected, for blog posts, docs, README files and slides. They look like the diagrams that are already in the blog and the docs.

**No robot, no racks, no animation here.** Reduct and the scenes are for the landing page.

## Start

Put `img/build.py` next to the images of the post. Never edit an SVG by hand, so the next change is one line in the script.

```python
# Regenerate with: python3 build.py
import sys
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE.resolve().parents[2] / "reduct-kit/diagrams"))
from blogkit import Diagram  # noqa: E402

d = Diagram()
d.card(0, 0, 200, 76, "Robot", "camera, LiDAR")
d.arrow((200, 38), (256, 38))
d.item(260, 8, 200, 60, "ReductStore", brand=True)
d.save(HERE / "robot-flow.svg")
```

Change `parents[2]` when the folder is not three levels below the root of the repository.

`reduct-kit/diagrams/examples/build.py` has finished figures, one with a phone version. Copy the closer one.

Show the SVG as an image: `![text](./img/name.svg)` in a post, an `img` tag on a page. Do not import it as a component, because its styles would leak into the page.

## Style

- **Purple is ReductStore.** A box on its own is solid purple (`brand=True` on `card` or `item`). A ReductStore with parts inside is white with a purple outline (`panel(..., brand=True)`).
- **Coral is what ReductStore stands on:** its storage, and ReductBridge (`accent=True`).
- **Everything else is white,** in a dashed zone that says where it runs: Edge, Cloud, Machine.
- Solid arrow for data, dashed for checks, optional paths and what belongs together.
- Sans for names, mono for technical words: protocols, entries, settings, endpoints.
- No icons, gradients, shadows or other colors. No title or caption inside the figure.

## Building blocks

| Call                     | What it draws                                                  |
| ------------------------ | -------------------------------------------------------------- |
| `card`                   | A box on its own, with a title and a line or bullets           |
| `item`                   | A smaller box inside a zone                                    |
| `zone`                   | Dashed frame for where things run                              |
| `panel`                  | A frame with a title, `brand=True` for ReductStore             |
| `records`                | A row of stored records. `labels="abac"` colors them by label  |
| `hatch`                  | Binary data                                                    |
| `arrow`, `line`, `guide` | Straight lines from point to point. `dashed=True`, `both=True` |
| `text`, `ellipsis`       | Labels next to arrows, and "and so on"                         |

## Keep it simple

- One idea per figure. Around 5 to 10 boxes. If it needs more, make two figures.
- At most about 760 wide, because the blog column is about 630 px. Go down, not wide. On pages of the website add a phone version, 330 wide, from top to bottom.
- Two sides that do the same thing look the same and line up.
- Leave space between boxes, 8 px or more, and 30 px or more for an arrow.
- **No line through a label.** Bring arrows in from the side where there is no text. This is the most common mistake in the figures we have.
- Names of software are one word: ReductStore, ReductBridge, ReductConsole. Otherwise use the names of the post or the docs page. Check claims against the docs.

## Before you hand it over

Look at a picture of it:

```bash
python3 reduct-kit/diagrams/blogkit.py preview /tmp/diagrams blog/<post>/img/*.svg
```

Nothing touches, no line crosses text, all labels are readable at the size of the page. The site has only a light mode, so there is no dark version. For a post with `image:` in its frontmatter, `render_social(diagram, HERE / "name-social.png")` makes the 1200 x 630 picture. Rendering needs Chromium (`CHROMIUM`, or `chromium` on the PATH).

Then `git rm` the image the new one replaces, once nothing else uses it.
