# Selected engineering projects

Feature SensorGuard AI and Access Obstacle Atlas on Home. Add Banking77 on Projects and cross-link it from LLM evaluation. This is a suggested editorial order. Each project supports a different claim about Dinesh's work and has public material a reader can inspect. Preserve the reference's image/text alternation. Use the project title, card copy and tags below, then open the detailed case study from the card.

## SensorGuard AI

**Card copy**  
What happens to an air-quality forecast when sensors stop reporting? SensorGuard AI compares forecast error and uncertainty under four simulated outage patterns.

**Tags** · Time series · Forecast uncertainty · ML reliability

**Challenge and solution**  
A missing sensor reading can coincide with the conditions a model most needs to see. The benchmark hides readings in controlled patterns, retains the simulated ground truth for evaluation, and compares forecasts as the available input ages.

**Architecture and technologies**  
A Python experiment generates hourly PM2.5-like readings, masks simulated observations and constructs time-ordered features. Persistence and Ridge regression use a 60/20/20 chronological train/calibration/test split. Split-conformal intervals target 90% nominal coverage. A separate freshness rule produces publish, caution and abstain states. The CLI and read-only FastAPI endpoint expose the experiment. A separate OpenAQ path records source provenance and replays historical measurements available at a given cutoff.

**Evidence and status**  
The public project documents a runnable synthetic benchmark and the historical replay workflow. The reported outputs include mean absolute error, empirical coverage, interval width and the fraction of forecasts retained. The 90% figure is a target. A verified numerical outcome for a specified run is pending. If adding a chart, retain the seed, outage type, model, metric and original run artifact. Describe real-world forecast validation as future work.

**Image and destinations**  
Request an approved capture of the benchmark view or generate a figure from a documented run. Caption it “Forecast uncertainty under a simulated sensor outage” and name the outage used. The linked project page responded when checked. [Repository and research limits](https://github.com/Dinesh0401/SensorGuard-AI#readme) · [Project site](https://dinesh0401.github.io/SensorGuard-AI/)

## Access Obstacle Atlas

**Card copy**  
A curb ramp can be visible while a parked scooter blocks its entrance. Access Obstacle Atlas lets reviewers mark the relevant image region, record the access impact and examine disagreements.

**Tags** · Computer vision · Human review · Accessibility

**Challenge and solution**  
Object detection can identify a vehicle in a photo. Reviewers use the surrounding scene to judge whether the vehicle blocks access. The workbench associates observations with individual regions so differences in judgment remain visible.

**Architecture and technologies**  
The public browser demo runs a COCO-trained SSDLite MobileNet v2 object detector with TensorFlow.js in a browser worker. Reviews persist on that device. The separate Python and Streamlit service provides shared photo and region review, a conflict queue and a patch-CNN experiment. The experiment compares majority labels with training that uses reviewer reliability estimated from adjudicated examples.

**Evidence and status**  
In one seeded synthetic experiment, 38 of 250 test patches contained obstructions. At the reported threshold, the baseline recovered 9 and reliability-aware training recovered 19. Each had zero false positives on 212 negative patches. On a separate synthetic localization test, average precision was 0.000 at IoU 0.5. Keep both findings together when presenting the experiment. Field validation on photographed streets remains open. The model proposes regions for human review.

**Image and destinations**  
Use the project's own illustrated crossing or a cleared photograph with a highlighted region. In the caption, identify which overlays come from a reviewer and which come from the detector. The public demo responded when checked. [Repository and experiment results](https://github.com/Dinesh0401/access-obstacle-atlas#readme) · [Review desk demo](https://access-obstacle-atlas.bubblybobcat3.chatgpt.site)

## Zero-Shot Intent Classification on Banking77

**Card copy**  
Can an LLM route a banking support question to the right intent from a list of 77? This evaluation compares two models on the same 500 queries using prompt-only inference.

**Tags** · LLM evaluation · Intent classification · Benchmarking

**Challenge and solution**  
Closely related banking requests can fit several plausible labels. The evaluator supplies the complete intent list in the system prompt, sends one customer query in the user prompt and scores the single returned label against the dataset's reference label.

**Architecture and technologies**  
Banking77 dataset → fixed 500-query evaluation subset → shared prompt setup → independent GPT-5.2 and GPT-5-Mini predictions → exact-match scoring. Use the dataset and model names as the stack labels. The source describes zero-shot inference without training or fine-tuning.

**Evidence and status**  
The README marks the single-query evaluation and 500-sample comparison complete. It reports 62.0% exact-match accuracy for GPT-5.2 and 60.4% for GPT-5-Mini. Label these as repository-reported results on this subset. Generalization across datasets, few-shot experiments and per-intent error analysis are listed as future work.

**Image and destinations**  
Set the two measured values in a small comparison table. Include the model names, sample count and metric in the caption. The repository is the verified destination. A live demo URL is pending. [Repository and reported comparison](https://github.com/Dinesh0401/Zero-Shot-Intent-Classification-on-Banking77#readme)

## Case-study fields that need the owner

Confirm personal contribution, collaborators, dates, permitted screenshots and preferred project order. Use a neutral project voice until Dinesh confirms first-person contribution claims. Treat the results above as source-reported. Recheck the README and destination links when the site is ready to publish.
