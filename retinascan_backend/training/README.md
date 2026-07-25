# Training the Stage-1 disease model

This trains the 4-class model: **Normal / Cataract / Diabetic / Glaucoma**.

## 1. Get the dataset

Kaggle: **Preprocessed Eye Diseases Fundus Images**
`https://www.kaggle.com/datasets/gunavenkatdoddi/preprocessed-eye-diseases-fundus-images`
(≈495 MB, ~1000 images per class).

Download the zip and extract it into `retinascan/training/dataset/` so you end up with one folder per class, e.g.:

```
training/dataset/
├── cataract/
├── diabetic_retinopathy/
├── glaucoma/
└── normal/
```

The training script auto-detects the class folders even if the zip extracts into
one nested subfolder, and maps folder names to the canonical labels the app uses
(`diabetic_retinopathy` → `Diabetic`, etc.).

## 2. Install dependencies

```bash
cd retinascan
python -m venv .venv
.venv\Scripts\activate        # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## 3. Train

```bash
python training/train_disease_model.py
```

This writes:
- `models/disease_model.keras` — the trained Stage-1 model
- `models/labels.json` — the class order (so the app never mislabels predictions)

## Notes for CPU training (Intel Ultra 5)

- The ImageNet base (**EfficientNetB0**) is **frozen** — only the small head trains,
  so each epoch is far cheaper than full fine-tuning.
- If epochs are still too slow, switch the base to `MobileNetV2` in
  `build_model()` (lighter and faster on CPU).
- `FINE_TUNE = False` by default. Turning it on unfreezes the top base block for a
  few extra epochs — better accuracy, noticeably slower on CPU.
- Optional speed-up: because the base is frozen, you can pre-extract features once
  and train only the head on the cached vectors — much faster on CPU. (Not wired
  in by default to keep the script simple.)
