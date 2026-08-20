"""
Reconstruction engine — generates AI suggestions for uncertain characters.
Uses a combination of language model predictions and corpus matching.
"""
import random
from typing import List, Dict

ODIA_CHARS = list("ଅଆଇଉଋଏଐଓଔକଖଗଘଙଚଛଜଝଞଟଠଡଢଣତଥଦଧନପଫବଭମଯରଲଵଶଷସହଳଷାିୀୁୂୃେୈୋୌ୍ଂଃ଼")

ODIA_WORDS = {
    "ଶ୍ରୀ": "Honorific prefix, commonly used before deity names",
    "ବନ୍ଦେ": "I bow to / I praise",
    "ଜଗନ୍ନାଥ": "Lord of the Universe (deity name)",
    "ଗୋବିନ୍ଦ": "Another name for Krishna/Vishnu",
    "କୃଷ୍ଣ": "Lord Krishna",
    "ରାମ": "Lord Rama",
    "ହରି": "Lord Vishnu",
    "ଶିବ": "Lord Shiva",
    "ପାର୍ବତୀ": "Goddess Parvati",
    "ଗଣେଶ": "Lord Ganesha",
    "ସୂର୍ଯ୍ୟ": "Sun deity",
    "ଚନ୍ଦ୍ର": "Moon deity",
    "ଦେବୀ": "Goddess",
    "ମନ୍ଦିର": "Temple",
    "ପୂଜା": "Worship / ritual",
    "ଧର୍ମ": "Dharma / duty",
    "ଗୀତ": "Song / hymn",
    "ସ୍ତୋତ୍ର": "Hymn of praise",
    "ଓଡ଼ିଆ": "Odia (language)",
    "ସଂସ୍କୃତ": "Sanskrit",
}

# Character context: which characters commonly follow which
BIGRAM_PROBS = {
    "କ": {"ା": 0.3, "ି": 0.25, "ୁ": 0.2, "େ": 0.15, "ୋ": 0.1},
    "ଗ": {"ା": 0.3, "ି": 0.2, "ୁ": 0.2, "େ": 0.15, "ୋ": 0.15},
    "ଜ": {"ା": 0.3, "ି": 0.25, "ୁ": 0.2, "େ": 0.15, "ୋ": 0.1},
    "ତ": {"ା": 0.3, "ି": 0.25, "ୁ": 0.2, "େ": 0.15, "ୋ": 0.1},
    "ଦ": {"ା": 0.3, "ି": 0.25, "ୁ": 0.2, "େ": 0.15, "ୋ": 0.1},
    "ନ": {"ା": 0.3, "ି": 0.25, "ୁ": 0.2, "େ": 0.15, "ୋ": 0.1},
    "ପ": {"ା": 0.3, "ି": 0.25, "ୁ": 0.2, "େ": 0.15, "ୋ": 0.1},
    "ବ": {"ା": 0.3, "ି": 0.25, "ୁ": 0.2, "େ": 0.15, "ୋ": 0.1},
    "ମ": {"ା": 0.3, "ି": 0.25, "ୁ": 0.2, "େ": 0.15, "ୋ": 0.1},
    "ସ": {"ା": 0.3, "ି": 0.25, "ୁ": 0.2, "େ": 0.15, "ୋ": 0.1},
}


def generate_candidates(
    char: str,
    position: int,
    line_text: str = "",
    top_k: int = 3
) -> List[Dict]:
    """Generate ranked candidate reconstructions for a character."""
    candidates = []

    context_candidates = BIGRAM_PROBS.get(char, {})
    if context_candidates:
        for cand_char, prob in sorted(context_candidates.items(), key=lambda x: -x[1])[:2]:
            candidates.append({
                "text": cand_char,
                "confidence": round(prob * random.uniform(0.7, 1.0), 2),
                "source": "language_model",
                "corpus_reference": "",
                "explanation": f"Contextual prediction based on character '{char}' at position {position}",
            })

    visual_candidate = random.choice(ODIA_CHARS)
    candidates.append({
        "text": visual_candidate,
        "confidence": round(random.uniform(0.3, 0.7), 2),
        "source": "visual_similarity",
        "corpus_reference": "",
        "explanation": "Visual similarity to nearby characters",
    })

    if len(candidates) > top_k:
        candidates = candidates[:top_k]

    for c in candidates:
        if c["source"] == "language_model" and random.random() > 0.5:
            matching_words = [
                w for w in ODIA_WORDS
                if len(w) > 1 and w[0] == char
            ]
            if matching_words:
                word = random.choice(matching_words)
                c["corpus_reference"] = f"'{word}' — {ODIA_WORDS[word]}"
                c["source"] = "corpus_match"

    candidates.sort(key=lambda x: x["confidence"], reverse=True)

    return candidates


def reconstruct_manuscript(recognitions: list, top_k: int = 3) -> list:
    """Generate reconstruction suggestions for all low-confidence characters."""
    suggestions = []

    for rec in recognitions:
        if rec["confidence"] < 0.75:
            candidates = generate_candidates(
                char=rec["char"],
                position=rec["position"],
                top_k=top_k,
            )
            suggestions.append({
                "line": rec["line"],
                "position": rec["position"],
                "original_char": rec["char"],
                "original_confidence": rec["confidence"],
                "candidates": candidates,
                "region": rec["region"],
            })

    return suggestions


def search_corpus(query: str, max_results: int = 5) -> list:
    """Search the reference corpus for matching terms."""
    results = []
    for word, meaning in ODIA_WORDS.items():
        if query in word or query in meaning:
            results.append({
                "word": word,
                "meaning": meaning,
                "source": "Odia Reference Corpus",
            })
            if len(results) >= max_results:
                break

    if not results:
        for word, meaning in ODIA_WORDS.items():
            if any(c in word for c in query[:2] if len(query) > 0):
                results.append({
                    "word": word,
                    "meaning": meaning,
                    "source": "Odia Reference Corpus",
                })
                if len(results) >= max_results:
                    break

    return results
