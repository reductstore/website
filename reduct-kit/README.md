# Reduct Kit

Everything we use to draw for Reduct: the robot and its store, the block diagrams of the blog and docs, the logos, and the white paper.

Open `catalogue.html` in a browser to see all scenes and logos.

| Where                         | What                                                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `CONCEPT.md`                  | What the drawings mean and what stays the same. Read it before you draw or write                                                                 |
| `../src/components/reduct/`   | The scenes and their parts, as React components with motion. The only source of the robot                                                        |
| `svg/still/`, `svg/animated/` | The same scenes as files, for slides, README files and social posts                                                                              |
| `logo/`                       | The marks, without text. White versions are for dark backgrounds                                                                                 |
| `diagrams/`                   | Block and architecture diagrams, without the robot. `blogkit.py` draws them, `docs.py` holds the figures of "How does it work" and the ROS pages |
| `pictures/`                   | The link preview image and the picture of ReductConsole                                                                                          |
| `white-paper/`                | Text, diagrams and build script of the white paper                                                                                               |

## Draw something

Run these from the root of the repository. The Python scripts for pictures and the white paper need `pip install playwright && playwright install chromium`.

| I want to                                      | Do this                                                                                                          |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Use a scene on a page                          | `import { StoreScene } from "@site/src/components/reduct"`                                                       |
| Change the robot, a scene or the hero          | Edit `src/components/reduct/`, then `node reduct-kit/build.cjs`. It writes the hero, `svg/` and `catalogue.html` |
| Make a block diagram for a post or a docs page | Follow `.claude/skills/reductstore-diagrams/SKILL.md`                                                            |
| Change the link preview image                  | Edit and run `python3 reduct-kit/pictures/link_preview.py`                                                       |
| Change the white paper                         | Edit `white-paper/paper.html`, then `python3 reduct-kit/white-paper/build.py`                                    |

Never edit `svg/`, `catalogue.html`, the hero files or a generated diagram by hand.

## Rules

- The site has only a light mode. On a purple area, wrap a scene in `className="rk-on-dark"`.
- The robot is for the landing pages and light moments. The blog, docs and README files get plain block diagrams.
- Build new scenes from the pieces in `parts.tsx`. Do not redraw the robot, the rack or the blocks.
- Every scene also works without motion, for visitors who turned it off. Keep it that way.
