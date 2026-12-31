import csv
import tempfile
import unittest
from pathlib import Path

from spam_model import train


class SpamModelTest(unittest.TestCase):
    def test_training_and_prediction(self):
        dataset = Path(__file__).resolve().parents[1] / "demo.csv"
        model = train(dataset)
        self.assertEqual(model.predict(["win a free cash reward"])[0], "spam")
        self.assertEqual(model.predict(["please review the project report"])[0], "ham")

    def test_conflicting_duplicates_raise(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "emails.csv"
            with path.open("w", newline="", encoding="utf-8") as file:
                writer = csv.writer(file)
                writer.writerow(["label", "text"])
                writer.writerow(["spam", "test email"])
                writer.writerow(["ham", "TEST EMAIL"])
            with self.assertRaisesRegex(ValueError, "Conflicting duplicate"):
                train(path)


if __name__ == "__main__":
    unittest.main()
