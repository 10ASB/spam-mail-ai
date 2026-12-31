from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
import csv
import argparse
from pathlib import Path


def train(path):
    with open(path, encoding='utf-8-sig', newline='') as file:
        rows = list(csv.DictReader(file))
    unique = {}
    for row in rows:
        text = row['text'].strip()
        label = row['label'].strip().lower()
        if not text or label not in ('spam', 'ham'):
            raise ValueError('Expected nonempty text and spam/ham labels')
        key = ' '.join(text.lower().split())
        if key in unique and unique[key][1] != label:
            raise ValueError('Conflicting duplicate labels')
        unique[key] = (text, label)
    if not unique:
        raise ValueError('No valid emails found in dataset')
    X, y = zip(*unique.values())
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)
    model = make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), MultinomialNB())
    model.fit(X_train, y_train)
    print(classification_report(y_test, model.predict(X_test), zero_division=0))
    return model


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--data', default=Path(__file__).with_name('demo.csv'))
    args = parser.parse_args()
    model = train(args.data)
    while True:
        try:
            email = input('Enter email (blank to exit): ').strip()
        except (EOFError, KeyboardInterrupt):
            print()
            break
        if not email:
            break
        print('Prediction:', model.predict([email])[0])
