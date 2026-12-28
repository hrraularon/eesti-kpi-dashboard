import json
import re
from datetime import datetime, timezone, date
from pathlib import Path

import requests
from bs4 import BeautifulSoup

FITCH_URL = (
    "https://www.fitchratings.com/entity/"
    "estonia-80442241#ratings"
)

MINISTRY_URL = "https://www.fin.ee/krediidireitingud"

OUTPUT = Path("credit-rating.json")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (compatible; DashboardUpdater/1.0)"
}

VALID_RATINGS = {
    "AAA", "AA+", "AA", "AA-",
    "A+", "A", "A-",
    "BBB+", "BBB", "BBB-",
    "BB+", "BB", "BB-",
    "B+", "B", "B-",
    "CCC+", "CCC", "CCC-",
    "CC", "C", "D", "RD"
}


def get_soup(url):
    response = requests.get(
        url,
        headers=HEADERS,
        timeout=30
    )
    response.raise_for_status()
    return BeautifulSoup(response.text, "html.parser")


def parse_date(text):
    text = text.strip()

    for fmt in ("%d-%b-%Y", "%d.%m.%Y", "%Y-%m-%d"):
        try:
            value = datetime.strptime(text, fmt).date()
            if value > date.today():
                raise ValueError("Kuupäev on tulevikus")
            return value.isoformat()
        except ValueError:
            continue

    raise ValueError(f"Tundmatu kuupäev: {text}")


def get_fitch_rating():
    soup = get_soup(FITCH_URL)

    for table in soup.find_all("table"):
        rows = table.find_all("tr")

        for row in rows:
            cells = [
                c.get_text(" ", strip=True)
                for c in row.find_all(["th", "td"], recursive=False)
            ]

            # Fitch: Rating | Action | Date | Type
            if (
                len(cells) >= 4
                and cells[3] == "Long Term Issuer Default Rating"
            ):
                rating = cells[0].strip()

                if rating not in VALID_RATINGS:
                    raise ValueError("Tundmatu Fitchi reiting")

                period = parse_date(cells[2])

                return {
                    "rating": rating,
                    "period": period,
                    "source": "Fitch Ratings",
                    "source_url": FITCH_URL
                }

    raise ValueError(
        "Fitchi pikaajalist riigireitingut ei leitud"
    )


def get_ministry_rating():
    soup = get_soup(MINISTRY_URL)

    for row in soup.find_all("tr"):
        cells = [
            c.get_text(" ", strip=True)
            for c in row.find_all(["th", "td"], recursive=False)
        ]

        # Rahandusministeeriumi tabel:
        # Agentuur | Reiting | Väljavaade |
        # Kehtib alates | Kinnitatud / üle vaadatud
        if len(cells) >= 5 and cells[0].strip() == "Fitch":

            rating = cells[1].strip()

            if rating not in VALID_RATINGS:
                raise ValueError("Tundmatu reiting")

            period = parse_date(cells[4])

            outlook_text = cells[2].lower().strip()

            outlook_map = {
                "stabiilne": "Stabiilne",
                "positiivne": "Positiivne",
                "negatiivne": "Negatiivne"
            }

            outlook = outlook_map.get(
                outlook_text, "Täpsustamata"
            )

            return {
                "rating": rating,
                "period": period,
                "outlook": outlook,
                "source": "Rahandusministeerium / Fitch",
                "source_url": MINISTRY_URL
            }

    raise ValueError(
        "Rahandusministeeriumi Fitchi reitingut ei leitud"
    )


def main():
    errors = []

    # Kasutame Rahandusministeeriumi tabelit ka
    # väljavaate kinnitamiseks.
    ministry = None

    try:
        ministry = get_ministry_rating()
        print("Rahandusministeeriumi andmed leitud")
    except Exception as err:
        errors.append(f"Rahandusministeerium: {err}")

    try:
        result = get_fitch_rating()
        print("Fitchi andmed leitud")
    except Exception as err:
        errors.append(f"Fitch: {err}")
        result = None

    if result is None:
        if ministry is None:
            raise RuntimeError(
                "Kumbki allikas ei töötanud: "
                + "; ".join(errors)
            )
        result = ministry

    # Kui mõlemad allikad töötavad, võrdleme kuupäevi.
    # Uuema ametliku kande korral kasutame seda.
    if ministry is not None:
        if ministry["period"] > result["period"]:
            result = ministry

        elif ministry["period"] == result["period"]:
            if ministry["rating"] != result["rating"]:
                raise ValueError(
                    "Fitchi ja Rahandusministeeriumi "
                    "reitingud ei ühti"
                )

        # Varuallikast saame teada väljavaate.
        if ministry["rating"] == result["rating"]:
            result["outlook"] = ministry["outlook"]

    result.setdefault("outlook", "Täpsustamata")

    result["updated"] = datetime.now(
        timezone.utc
    ).isoformat()

    # Kirjutame JSON-i alles pärast edukat kontrolli.
    OUTPUT.write_text(
        json.dumps(
            result,
            ensure_ascii=False,
            indent=2
        ),
        encoding="utf-8"
    )

    print(json.dumps(
        result,
        ensure_ascii=False,
        indent=2
    ))


if __name__ == "__main__":
    main()
