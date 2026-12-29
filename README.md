<div align="center">

<img src="mark.svg" width="70" alt="">

# StreamGUI-Mem

**Evaluating Streaming GUI Memory for Unknown Future Tasks with StreamGUI-Mem**

[Project page](https://kongtongshangu.github.io/StreamGUI-Mem/) · [Video demo](https://kongtongshangu.github.io/StreamGUI-Mem/#demo) · [History edits](https://kongtongshangu.github.io/StreamGUI-Mem/#interventions) · [Results](https://kongtongshangu.github.io/StreamGUI-Mem/#results) · [Dataset details](https://kongtongshangu.github.io/StreamGUI-Mem/#dataset)

</div>

## What should an agent remember before it knows the task?

A GUI agent observes a stream of screens with limited memory. Once the stream ends, we freeze that memory and give three independent readers different requests. Each reader sees the same final screen. We verify its action by reading the stored value back from the application.

Changing one historical fact lets us check two kinds of behavior. A request that depends on the edit should produce a different action. An unrelated request should still produce the original action.

| Split | Sources | Recordings | Requests |
|:--|--:|--:|--:|
| Main applications | 60 | 360 | 1,080 |
| Held-out applications | 25 | 150 | 450 |
| AI-simulated sessions | 100 | 100 | 300 |
| **Total** | **185** | **610** | **1,830** |

The controlled splits cover 23 applications. We evaluate the scripted sessions separately.

## Try the benchmark

[![StreamGUI-Mem evaluation framework](demo/framework.png)](https://kongtongshangu.github.io/StreamGUI-Mem/#demo)

[Watch four short recordings](https://kongtongshangu.github.io/StreamGUI-Mem/#demo) from Mattermost, Nextcloud Calendar, TiddlyWiki and BookStack. Take a short note, freeze it and try three practice requests. Each answer links back to the moment where the evidence appeared.

The clips are continuous excerpts transcoded for web playback. The English summaries and practice questions are specific to the website. The exercise runs locally in your browser and does not contribute to benchmark scores.

## Resources

- **Paper** · Coming soon
- **Benchmark code** · Coming soon
- **Dataset** · [Observation videos on Hugging Face](https://huggingface.co/datasets/hugoverse/StreamGUI-Mem) are currently private and require access.

## Website

This repository contains the static project page. Open `index.html` in a modern browser to preview it locally. The example is illustrative. The interactive chart in `site.js` uses aggregate results from the controlled evaluation.

