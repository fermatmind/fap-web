# Age-Only Local Inference — License & Provenance Notice

## Runtime (`onnxruntime-web`)
- **Package**: `onnxruntime-web`
- **Pinned Version**: `1.21.0`
- **Source**: npm registry (`https://registry.npmjs.org/onnxruntime-web/-/onnxruntime-web-1.21.0.tgz`)
- **Code License**: MIT License (Copyright Microsoft Corporation)
- **Redistribution**: Permitted under MIT License with copyright notice retained.
- **Files & SHA-256**:
  - `ort.wasm.min.mjs`: `5118f6b62b123b74a7af80dccd6dc96d3651a39d02b37edfc0d9831982f1f898`
  - `ort-wasm-simd-threaded.mjs`: `e9ba2350c370278fc90108f1514fb9ce6a4051341ab977b5b0dca7eca9e78dfa`
  - `ort-wasm-simd-threaded.wasm`: `06b3f98e5aa2fffec1e3ac57a48bf1073828c6624e14d210750bc596c2e35d65`

## Model Weights (`age_googlenet.onnx`)
- **Model**: ONNX Model Zoo `googlenet_age_adience` (`onnxmodelzoo/age_googlenet`)
- **Source**: `https://huggingface.co/onnxmodelzoo/age_googlenet/resolve/main/age_googlenet.onnx` (origin: `onnx/models` `vision/body_analysis/age_gender`)
- **Weights License**: Apache License 2.0 (SPDX-License-Identifier: Apache-2.0)
- **Redistribution**: Permitted under Apache-2.0 with attribution.
- **SHA-256**: `fa2a3228e425056aa2b080b3afd3cf607327c86616e952602ed67b5fc16ab356`
- **Architecture & Compliance**:
  - Strictly **age-only** GoogLeNet classifier (8 Adience age brackets: `0–2`, `4–6`, `8–12`, `15–20`, `25–32`, `38–43`, `48–53`, `60–100`).
  - Input: `input` tensor `[1, 3, 224, 224]` float32 BGR with channel means `[104, 117, 123]`.
  - Output: `loss3/loss3_Y` tensor `[1, 8]` probabilities.
  - **No gender classification head** exists in this network.
  - Loaded lazily **only** when the user explicitly initiates visual age estimation.
  - Not calibrated for age verification; outputs are recreational visual age bracket estimates only.
