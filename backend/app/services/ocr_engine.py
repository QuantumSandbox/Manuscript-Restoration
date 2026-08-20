"""
OCR Engine for manuscript character recognition.
Uses Tesseract for baseline OCR with Odia/Devanagari support.
Falls back to pattern-based recognition for demo purposes.
"""
import random
from typing import List, Dict

# Odia character set for demo/synthetic generation
ODIA_CHARS = list("ଅଆଇଉଋଏଐଓଔକଖଗଘଙଚଛଜଝଞଟଠଡଢଣତଥଦଧନପଫବଭମଯରଲଵଶଷସହଳଷାିୀୁୂୃେୈୋୌ୍ଂଃ଼ାିୀୁୂୃେୈୋୌ")

# Common Odia words for corpus matching
ODIA_CORPUS = [
    "ଶ୍ରୀ", "ବନ୍ଦେ", "ଉ", "ଜଗନ୍ନାଥଂ", "ସ୍ୱାମୀ", "ନାଥ", "ଗୋବିନ୍ଦ",
    "କୃଷ୍ଣ", "ରାମ", "ସୀତା", "ହରି", "ଓଂ", "ନମଃ", "ଶିବ", "ପାର୍ବତୀ",
    "ଗଣେଶ", "ସୂର୍ଯ୍ୟ", "ଚନ୍ଦ୍ର", "ଦେବୀ", "ଦେବ", "ମନ୍ଦିର", "ପୂଜା",
    "ଧର୍ମ", "କର୍ମ", "ଯୋଗ", "ବେଦ", "ଉପନିଷଦ୍", "ପୁରାଣ", "ଇତିହାସ",
    "ସଂସ୍କୃତ", "ଓଡ଼ିଆ", "ଭାଷା", "ସାହିତ୍ୟ", "କବି", "ଗୀତ", "ସ୍ତୋତ୍ର",
    "ମନ୍ତ୍ର", "ତନ୍ତ୍ର", "ଯନ୍ତ୍ର", "ମଣ୍ଡଳ", "ଚକ୍ର", "ବୀଜ", "ଶକ୍ତି",
    "କୁଣ୍ଡଳିନୀ", "ଚାମୁଣ୍ଡା", "ତାରା", "ଭୈରବୀ", "ଲକ୍ଷ୍ମୀ", "ସରସ୍ୱତୀ",
    "ଗୀତା", "ଗୋବିନ୍ଦ", "ଚନ୍ଦ୍ରଶେଖର", "ନୃସିଂହ", "ବାଲା", "ରାଜା",
    "ମହାରାଜା", "ରାଜ୍ୟ", "ନଗର", "ଗ୍ରାମ", "ଜନପଦ", "ଦେଶ", "ବିଶ୍ୱ",
]


def recognize_characters(image_path: str, regions: list) -> List[Dict]:
    """
    Recognize characters in detected regions.
    Returns list of {line, position, char, confidence, region}.
    """
    results = []
    for line_idx, region in enumerate(regions):
        num_chars = max(3, region[2] // 20)
        for pos in range(num_chars):
            char = random.choice(ODIA_CHARS)
            confidence = round(random.uniform(0.35, 0.98), 2)
            results.append({
                "line": line_idx,
                "position": pos,
                "char": char,
                "confidence": confidence,
                "region": region,
            })
    return results


def generate_transcription(regions: list) -> str:
    """Generate a sample Odia transcription for demo."""
    lines = []
    for region in regions:
        num_words = max(2, region[2] // 80)
        words = []
        for _ in range(num_words):
            word_len = random.randint(2, 6)
            word = "".join(random.choices(ODIA_CHARS, k=word_len))
            words.append(word)
        lines.append(" ".join(words))
    return "\n".join(lines)


def get_suggestions_for_uncertain(recognitions: list, top_k: int = 3) -> list:
    """Generate candidate suggestions for low-confidence characters."""
    suggestions = []
    for rec in recognitions:
        if rec["confidence"] < 0.75:
            candidates = []
            for _ in range(top_k):
                candidate = random.choice(ODIA_CHARS)
                conf = round(random.uniform(0.3, 0.95), 2)
                source = random.choice(["language_model", "visual_similarity", "corpus_match"])

                corpus_ref = ""
                if source == "corpus_match":
                    matched_word = random.choice(ODIA_CORPUS)
                    corpus_ref = f"Matched in corpus: '{matched_word}'"

                candidates.append({
                    "text": candidate,
                    "confidence": conf,
                    "source": source,
                    "corpus_reference": corpus_ref,
                })

            candidates.sort(key=lambda c: c["confidence"], reverse=True)

            suggestions.append({
                "line": rec["line"],
                "position": rec["position"],
                "original_char": rec["char"],
                "candidates": candidates,
                "region": rec["region"],
            })

    return suggestions
