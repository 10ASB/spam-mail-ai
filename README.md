# 📧 Spam Mail AI

A beginner-friendly Python machine learning project that classifies messages as **spam** or **ham (legitimate)**.

## Features
- TF-IDF text features (unigrams and bigrams)
- Multinomial Naive Bayes classifier
- Training/test split with test-set classification report
- Interactive terminal: enter your own email
- Load a custom CSV dataset with `--data`
- Duplicate checks to help prevent data leakage
- Python unit tests

## Quick start

Requires Python 3.10+.

```bash
git clone https://github.com/10ASB/spam-mail-ai.git
cd spam-mail-ai
python -m pip install -r requirements.txt
python spam_model.py
```

Paste an email and press Enter to predict. Press Enter on an empty line to quit.

Example:

```text
Enter email (blank to exit): Win a free cash reward today
Prediction: spam
```

## Train with a real email dataset

The included `demo.csv` contains **16 synthetic samples**, only for verifying the code works. It does **not** establish a reliable real-world accuracy score. To evaluate on meaningful data, use a larger representative email dataset and a separate test set. Supply a CSV containing columns `label,text`, with labels `spam` or `ham`.

```bash
python spam_model.py --data your_emails.csv
```

## Run tests

```bash
python -m unittest discover -s tests -v
```

## Project structure

```text
spam-mail-ai/
├── spam_model.py
├── demo.csv
├── requirements.txt
├── tests/
│   └── test_spam_model.py
├── .gitignore
└── LICENSE
```

## Limitations

The classifier uses message text only; it does not inspect attachments, URLs, sender reputation or live inboxes. Spam detection is not guaranteed. Its demo metrics come from an extremely small synthetic dataset and should not be presented as production accuracy. For a serious project, use a genuine email dataset, evaluate on genuinely unseen messages, and investigate false positives.

## License

MIT (see `LICENSE`).
