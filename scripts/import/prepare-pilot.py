"""Construit le SQL du pilote approuvé sans connexion réseau (Python 3.10+, openpyxl 3.1)."""
import base64
import hashlib
import importlib
import json
import re
from io import BytesIO
from pathlib import Path

from openpyxl import load_workbook

audit = importlib.import_module("inspect-pilot")
SHA = "a88dabaad38ece3bff18e4915f3a281f6dc5d259a0606776a3f7693c9dc00dfb"
ROOT = Path(__file__).resolve().parents[2]
SNAP = ROOT / "docs/sprints/04-sprint/Livrables/instantanes/20261221T164206Z-a88dabaad38e"
BRANCHES = {
    "Statistiques et organisation des données": "STA",
    "Suites numériques": "SUI",
    "Fonctions et analyse": "ANA",
}
NOTIONS = {
    "Comprendre les pourcentages": "PCT",
    "Les augmentations et les réductions": "EVO",
    "Les suites arithmétiques": "ARI",
    "Les suites géométriques": "GEO",
    "Comprendre la dérivée": "INT",
    "Calculer une dérivée": "CAL",
    "Étudier les variations d’une fonction": "VAR",
    "Trouver un maximum ou un minimum": "EXT",
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def prepare():
    inventory = json.loads((SNAP / "inventaire.json").read_bytes())
    raw = (SNAP / "Classeur_contenus_pilote.xlsx").read_bytes()
    require(hashlib.sha256(raw).hexdigest() == SHA == inventory["sha256"], "Instantané modifié")
    for name in ("contrat-import-contenus-v1.md", "medias.json"):
        actual = hashlib.sha256((audit.ROOT / name).read_bytes()).hexdigest()
        require(actual == inventory["source"][name + "_sha256"], name)
    report = audit.inspect(raw)
    require(not report["anomalies"], report["anomalies"])
    require(report["types"] == {"Choix multiple": 153, "Texte": 47}, "Types de réponse")
    book = load_workbook(BytesIO(raw), data_only=True)

    def records(name):
        tab = report["onglets"][name]
        require(tab["lignes"] == inventory["onglets"][name]["lignes"], name)
        for item in tab["lignes"]:
            yield {label: book[name][col + str(item["ligne"])].value
                   for col, label in tab["colonnes"].items()}

    lessons, challenges, notions = [], [], {}
    for r in records(audit.LESSONS):
        text = r["Rappel utile"] + " " + r["Piste de démarche"]
        # Encadrer la longueur hors formules sans traiter les opérateurs comme des mots.
        lower = sum(len(s) > 1 and s.isalpha() for s in re.findall(r"\w+", text))
        require(30 <= lower and len(text.split()) <= 100, r["ID leçon"])
        n = r["Notion"]
        notions[n] = dict(id=NOTIONS[n], name=n, branch_id=BRANCHES[r["Branche"]])
        lessons.append(dict(id=r["ID leçon"], notion_id=NOTIONS[n], position=r["N° leçon"],
                            difficulty=r["Niveau de difficulté"], title=r["Titre"],
                            reminder=r["Rappel utile"], guidance=r["Piste de démarche"],
                            status=r["Statut"]))
    for r in records(audit.CHALLENGES):
        def forms(field):
            return [v.strip() for v in r[field].split("|")] if r[field] else None

        challenges.append(dict(id=r["ID défi"], lesson_id=r["ID leçon"], position=r["N° défi"],
                               kind=r["Type de réponse"], question=r["Question"],
                               choice_a=r["Choix A"], choice_b=r["Choix B"], choice_c=r["Choix C"],
                               expected_answer=r["Réponse attendue"], explanation=r["Explication"],
                               accepted_forms=forms(audit.ACCEPT), rejected_forms=forms(audit.REJECT),
                               unit=r["Unité"], precision_rule=r["Précision requise"], status=r["Statut"]))
    require((len(notions), len(lessons), len(challenges)) == (8, 40, 200), "Couverture")
    data = dict(branches=[dict(id=k, name=n) for n, k in BRANCHES.items()],
                notions=list(notions.values()), lessons=lessons, challenges=challenges)
    payload = json.dumps(data, sort_keys=True, ensure_ascii=False, separators=(",", ":")).encode()
    digest = hashlib.sha256(payload).hexdigest()
    template = (ROOT / "scripts/import/publish-pilot.sql.in").read_text(encoding="utf-8")
    sql = (template.replace("@XLSX@", SHA).replace("@DIGEST@", digest)
           .replace("@BASE64@", base64.b64encode(payload).decode("ascii")))
    out = ROOT / "supabase/.temp" / f"pilot-{SHA}.sql"
    out.parent.mkdir(exist_ok=True)
    out.write_text(sql, encoding="utf-8", newline="\n")
    print({key: len(rows) for key, rows in data.items()}, digest)
    print(out)


if __name__ == "__main__":
    prepare()
