"""Inspection locale du pilote XLSX (Python 3.10+ et openpyxl 3.1). Aucune écriture en base."""
import argparse
import hashlib
import json
import re
import sys
from collections import Counter
from fractions import Fraction
from io import BytesIO
from pathlib import Path

from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[1] / "docs" / "contenues"
LESSONS, CHALLENGES, GUIDE = "Mini-leçons", "Défis", "Guide de saisie"
LESSON, CHALLENGE = "ID leçon", "ID défi"
MEDIA, WORDS, STATUS = "Références média", "Mots (auto)", "Statut"
LEVEL, KIND, ANSWER = "Niveau de difficulté", "Type de réponse", "Réponse attendue"
ACCEPT, REJECT = "Formes acceptées (texte)", "Formes refusées (texte)"
CHOICES = ["Choix A", "Choix B", "Choix C"]
BASE = [LESSON, "Notion", "Branche", STATUS]
REQUIRED = {
    LESSONS: BASE + [LEVEL, "N° leçon", "Titre", "Rappel utile", "Piste de démarche"],
    CHALLENGES: BASE + [CHALLENGE, "N° défi", KIND, "Question", ANSWER, "Explication"],
}


def normalize(value):
    value = value.strip()
    number = value.replace("−", "-").replace(",", ".")
    if re.fullmatch(r"[+-]?\d+(?:\.\d+|/\d+)?", number):
        return Fraction(number)
    return value


def inspect(raw):
    book = load_workbook(BytesIO(raw), data_only=True)
    formulas = load_workbook(BytesIO(raw), data_only=False)
    contract = (ROOT / "contrat-import-contenus-v1.md").read_text(encoding="utf-8")

    # Seule la première table du contrat donne les huit couples canoniques.
    section = contract.split("| Notion canonique | Branche canonique |")[1].split("\n\n")[0]
    mapping = dict(re.findall(r"^\| ([^|\n]+) \| ([^|\n]+) \|$", section, re.M))
    if len(mapping) != 8:
        raise ValueError("Référentiel de huit notions introuvable dans le contrat")
    manifest = json.loads((ROOT / "medias.json").read_bytes())
    media = Counter(item["path"] for item in manifest)
    sheets, issues, warnings, lessons, seen, links = {}, [], [], {}, set(), []
    groups = {LESSONS: Counter(), CHALLENGES: Counter()}
    for name in REQUIRED:
        if name not in book.sheetnames:
            raise ValueError(f"Onglet requis absent ({name})")
    for name in book.sheetnames:
        sheet = book[name]
        info = sheets[name] = {"visibilité": sheet.sheet_state,
                               "tables": {n: sheet.tables[n].ref for n in sheet.tables}}
        if name not in (*REQUIRED, GUIDE):
            info["usage"] = "hors contrat"
            continue
        key = {LESSONS: LESSON, CHALLENGES: CHALLENGE, GUIDE: "Onglet"}[name]
        header = next((row for row in sheet.rows if any(c.value == key for c in row)), None)
        if not header:
            raise ValueError(f"En-tête {key} absent de {name}")
        names = [c.value for c in header if c.value and c.value != "Auteur"]
        expected = set(REQUIRED.get(name, []))
        if name == CHALLENGES:
            expected.update(CHOICES + [ACCEPT, REJECT])
        if len(set(names)) != len(names) or expected.difference(names):
            raise ValueError(f"{name} ligne {header[0].row} : en-têtes dupliqués ou manquants {expected.difference(names)}")
        info["ligne_entêtes"] = header[0].row
        info["colonnes"] = {c.column_letter: c.value for c in header if c.value in names}
        if name == GUIDE:
            info["usage"] = "notice exclue"
            info["lignes_notice"] = [row[0].row for row in sheet.iter_rows(min_row=header[0].row+1)
                                     if any(c.value for c in row)]

    for name, key, rank, parent in [(LESSONS, LESSON, "N° leçon", "Notion"),
                                    (CHALLENGES, CHALLENGE, "N° défi", LESSON)]:
        sheet, info = book[name], sheets[name]
        rows = info["lignes"] = []
        for i in range(info["ligne_entêtes"]+1, sheet.max_row+1):
            cells = {label: sheet[col + str(i)] for col, label in info["colonnes"].items()}
            row = {field: (cell.value if cell.value is not None else "") for field, cell in cells.items()}
            if not any(str(v).strip() for v in row.values()):
                continue
            uid = row[key]

            def error(code, field, message, dest=issues):
                dest.append(dict(onglet=name, ligne=i, id=uid or None, champ=field, code=code, message=message))

            if not str(uid).strip():
                info.setdefault("exclues", []).append({"ligne": i, "valeurs": {k:v for k,v in row.items() if v != ""}})
                error("ID_MISSING", key, "Ligne non vide sans identifiant. Vérifier ou corriger la source.")
                continue
            if uid in seen:
                error("ID_DUPLICATE", key, "Identifiant déjà rencontré.")
            seen.add(uid)
            for field in REQUIRED[name]:
                if not str(row[field]).strip():
                    error("REQUIRED", field, "Champ obligatoire vide.")
            for field, cell in cells.items():
                if field not in (rank, WORDS) and (not isinstance(row[field], str)
                        or formulas[name][cell.coordinate].data_type in ("e", "f")):
                    error("TEXT_REQUIRED", field, "Texte attendu sans erreur ni formule.")
                    row[field] = str(row[field])
            if row[STATUS] != "Validé":
                error("STATUS", STATUS, f"Statut « {row[STATUS]} » non publiable.")
            if mapping.get(row["Notion"]) != row["Branche"]:
                error("REFERENCE", "Branche", "Couple notion et branche hors référentiel.")
            position = row[rank]
            groups[name][row[parent], position] += 1
            if type(position) is not int or not 1 <= position <= 5 or groups[name][row[parent], position] > 1:
                error("RANK", rank, "Rang invalide ou déjà attribué dans le groupe.")
            item = {"ligne": i, "id": uid, "parent": row[parent], "rang": position, "statut": row[STATUS]}
            rows.append(item)
            if row.get(MEDIA):
                paths = [p.strip() for p in row[MEDIA].split("|")]
                link = cells[MEDIA].hyperlink
                if link and paths != [link.target]:
                    error("LINK_TARGET", MEDIA, "Cible Excel différente du libellé.")
                item["liens_locaux"] = paths
                for path in paths:
                    links.append(path)
                    if media[path] != 1 or not (ROOT / path).is_file():
                        error("MEDIA_PATH", MEDIA, "Chemin absent, ambigu ou sans fichier local.")
            if name == LESSONS:
                lessons[uid] = row
                item.update(branche=row["Branche"], niveau=row[LEVEL])
                if row[LEVEL] not in ("Facile", "Intermédiaire", "Avancée"):
                    error("LEVEL", LEVEL, "Niveau inconnu.")
                text = row["Rappel utile"] + " " + row["Piste de démarche"]
                count = len(text.split())
                item["mots_bruts"] = count
                if not 30 <= count <= 100:
                    error("WORD_COUNT", WORDS, "Vérifier le nombre de mots hors formules.", warnings)
                if WORDS not in cells or row[WORDS] != count or formulas[name][cells[WORDS].coordinate].data_type != "f":
                    error("WORD_FORMULA", WORDS, "Formule absente ou résultat incohérent.", warnings)
                if re.search(r"\ble dessin\b", text, re.I):
                    error("DRAWING", "Rappel utile", "Mention explicite du dessin à relire sans média.", warnings)
                continue
            item["type"] = row[KIND]
            lesson = lessons.get(row[LESSON])
            if lesson is None:
                error("ORPHAN", LESSON, "Mini-leçon absente.")
            else:
                if lesson[STATUS] != "Validé":
                    error("PARENT_STATUS", LESSON, "Mini-leçon liée non validée.")
                for field in ["Notion", "Branche"]:
                    if lesson[field] != row[field]:
                        error("MISMATCH", field, "Rattachement différent de la mini-leçon.")
            choices = [str(row[k]).strip() for k in CHOICES]
            if row[KIND] == "Choix multiple":
                if not all(choices) or len(set(choices)) != 3 or row[ANSWER] not in ("A","B","C"):
                    error("QCM", ANSWER, "Trois choix distincts et une lettre A, B ou C sont requis.")
                if row[ACCEPT] or row[REJECT]:
                    error("QCM_FORMS", ACCEPT, "Formes texte interdites pour un QCM.")
            elif row[KIND] == "Texte":
                if any(choices):
                    error("TEXT_CHOICES", "Choix A/B/C", "Choix interdits pour une réponse texte.")
                try:
                    good, bad = ({normalize(v) for v in str(row[f]).split("|")} for f in (ACCEPT, REJECT))
                    target = normalize(str(row[ANSWER]))
                    if "" in good | bad or target not in good or good & bad or (
                            isinstance(target, Fraction) and good != {target}):
                        error("TEXT_FORMS", ACCEPT, "Variante manquante, contradictoire ou vide.")
                except ZeroDivisionError:
                    error("INVALID_FRACTION", ANSWER, "Dénominateur nul.")
            else:
                error("KIND", KIND, "Type de réponse inconnu.")
        info["statuts_identifiés"] = Counter(r["statut"] for r in rows)
        parents = mapping if name == LESSONS else lessons
        if groups[name] != Counter((p, n) for p in parents for n in range(1, 6)):
            issues.append(dict(onglet=name, ligne=None, id=None, champ=rank, code="COVERAGE",
                               message="Chaque parent doit porter exactement les rangs 1 à 5."))

    return {"sha256": hashlib.sha256(raw).hexdigest(), "octets": len(raw),
            "onglets": sheets, "liens_distincts": len(set(links)),
            "types": Counter(r["type"] for r in sheets[CHALLENGES]["lignes"]),
            "anomalies": issues, "avertissements": warnings}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("xlsx", type=Path, nargs="?", default=ROOT / "Classeur_contenus_pilote.xlsx")
    parser.add_argument("--sha256", help="Exiger cette empreinte avant lecture des onglets.")
    args = parser.parse_args()
    raw = args.xlsx.read_bytes()
    if args.sha256 and hashlib.sha256(raw).hexdigest() != args.sha256.lower():
        parser.error("Empreinte de l’instantané différente.")
    report = inspect(raw)
    sys.stdout.reconfigure(encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    sys.exit(1 if report["anomalies"] else 0)
