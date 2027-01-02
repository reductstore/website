# The concept

The store is the ReductStore logo: a rack with empty slots. Reduct is the small mobile robot that works in it. It brings blocks of data, puts them away, finds them again and takes copies elsewhere.

**Reduct** is the robot. **ReductStore** is the store.

**Spelling.** Software is one word: ReductStore, ReductBridge, ReductConsole, ReductCLI, ReductSelect. Plans and the account have a space: Reduct Pro, Reduct account. Commands and repos stay in lower case: `reduct-cli`. Reduct on its own is the umbrella and the robot.

## The words, and how we draw them

| Word        | What it is                                                                   | In the drawing                                        |
| ----------- | ---------------------------------------------------------------------------- | ----------------------------------------------------- |
| Bucket      | A container for data with its own settings, such as a quota                  | Rack                                                  |
| Entry       | One source of data in a bucket, with its own name                            | Shelf                                                 |
| Record      | One piece of data: a timestamp, labels and the content. Any format, any size | Square on a shelf                                     |
| Label       | A note on a record, such as `object = pallet`. You filter by it              | Small tag                                             |
| Time        | Every record has a timestamp. It is the main index                           | Left is older, right is newer. Ticks on the ground    |
| Query       | Ask by one or several entries, a time range and labels                       | Reduct lights up a shelf                              |
| Extension   | Reads known formats while a query runs                                       | Reader: a screen on a stand next to the rack          |
| Result      | What a query gives back                                                      | White sheet with a cut corner, floating above the lid |
| Replication | Copies selected records to another place                                     | Reduct drives a copy to a second rack                 |
| FIFO quota  | A full bucket drops its oldest data first                                    | Reduct takes the oldest square away                   |

We call the squares blocks. In the docs a block is something else: many records packed together on disk. Use "record" when you write for the site.

## Raw data and extensions

This is easy to get wrong, so here it is in order.

1. **ReductStore keeps data raw.** It does not know or care about the format. What goes in comes out the same.
2. **Without an extension** a query finds records by entry, time and labels, and returns them as they are.
3. **With an extension** the same query can also look inside. The extension decodes the record while the query runs, and returns something you can use directly.
4. **The stored record never changes** and never leaves its shelf.

So decoding is part of a query. It is not a step after storage and not a feature called "extend" or "process".

| Extension    | Reads                        | Gives back                                 |
| ------------ | ---------------------------- | ------------------------------------------ |
| ReductROS    | ROS messages, MCAP, rosbag   | JSON, or MCAP files                        |
| ReductSelect | JSON, CSV, Parquet, Protobuf | The rows and columns you ask for, with SQL |
| ReductVideo  | Raw H.264 chunks             | MP4 you can play                           |

## Data fusion

Several sources, the same moment, one table. `FusionScene` shows it.

- One query can read several entries at once, since v1.18. Entry names can use wildcards.
- ReductSelect can combine the rows of many records from a time window into one table, then run SQL on it. It takes two `select` steps: the first with `export.duration`, the second with `sql`.
- All of this happens on the server during the query. The stored records do not change.

The data has to be structured: JSON, CSV, Parquet or Protobuf. Do not show camera images going into a table.

**DataFusion**, in one word, is the SQL engine inside ReductSelect. "Data fusion", in two words, is combining sources. Keep them apart when you write.

ReductSelect is part of Reduct Pro.

## Fixed

This is what makes it recognizable. Everything else can move.

- **The block is the data, Reduct is not.** Reduct carries and finds blocks. It does not become one, open up or eat one.
- **Raw data stays on the shelf.** Only copies travel, and only results come out changed.
- **The shapes.** Flat lid, dark visor with two eyes, body, two wheels. No arms, no mouth. The lid does the carrying and lifting.
- **The rack** has the exact proportions of the ReductStore logo.
- **One type of data per shelf.**
- **Reduct looks the same on light and purple.** Only the rack and the blocks change color.
- **Coral** is Reduct, or the records that match. The result of a query is white, so it stands out from the robot.
- **Flat drawing.** No gradients, shadows or 3D.

| Color           | On light  | On purple |
| --------------- | --------- | --------- |
| Rack, blocks    | `#2B0548` | `#D9CCE8` |
| Icons on blocks | `#FFFFFF` | `#2B0548` |
| Coral           | `#DB817B` | `#DB817B` |
| Visor, wheels   | `#12011F` | `#12011F` |

## Logos and font

- **ReductStore:** the original mark with slightly softer corners, so it fits the kit. Same shape, one color.
- **Reduct:** the robot as a mark, in the navbar.
- **The files have no text.** Type the name next to the mark, as the navbar does today, in bold.
- **Font:** always the font of the website. Today that is the system font of each device, `var(--ifm-font-family-base)`. It looks a little different on Mac, Windows and Android, which is why the name should be real text and never part of the picture.

## What it can show

A menu, not a list to complete.

| Idea                                       | Scene                            |
| ------------------------------------------ | -------------------------------- |
| Data comes from robots and machines        | `CollectScene`                   |
| Data is put away in order                  | `StoreScene`, `HeroScene`        |
| Each source has its place                  | `ShelvesScene`                   |
| Data comes in over ROS, MQTT or HTTP       | `BridgeScene`                    |
| Copies of selected data go elsewhere       | `ReplicateScene`, `GatewayScene` |
| Records are processed one by one           | `ProcessScene`                   |
| You ask by source, time and label          | `QueryScene`                     |
| Raw data gets readable when you ask for it | `DecodeScene`, `SelectScene`     |
| Several sources become one table           | `FusionScene`                    |
| The oldest data makes room                 | `RetainScene`                    |
| Nothing here, waiting, done                | `EmptyScene`, `ReductAlone`      |
| A light touch on an existing page          | `DriveScene`, `ReductMark`       |
| Search in plain words                      | `AgentScene`                     |

## Before you publish

- Check product claims against the docs. They change.
- `AgentScene` shows semantic query, which is not released yet. Say so where you use it.
