import json
import re
from datetime import datetime, timezone
from pathlib import Path

import requests
from bs4 import BeautifulSoup

URL = "https://nasdaqbaltic.com/statistics/en/capitalization"

response = requests.get(
    URL,
    headers={"User-Agent": "Mozilla/5.0"},
    timeout=30
)

response.raise_for_status()

soup = BeautifulSoup(response.text, "html.parser")


def parse_number(text):
    text = (
        text.replace("\xa0", "")
            .replace(" ", "")
            .replace(",", "")
            .replace("€", "")
    )

    return float(text)


def extract_market(selector_text):

    heading = soup.find(
        lambda tag:
        tag.name in ["h2", "h3", "h4"]
        and tag.get_text(" ", strip=True)
        .lower()
        .startswith(selector_text.lower())
    )

    if heading is None:
        raise ValueError(
            f"Ei leidnud sektsiooni: {selector_text}"
        )

    table = heading.find_next("table")

    if table is None:
        raise ValueError(
            f"Ei leidnud tabelit: {selector_text}"
        )

    headers = [
        th.get_text(" ", strip=True)
        for th in table.find_all("th")
    ]

    dates = re.findall(
        r"\d{2}\.\d{2}\.\d{4}",
        " ".join(headers)
    )

    if not dates:
        raise ValueError(
            "Tabelist ei leitud kuupäevi"
        )

    latest_date = max(
        dates,
        key=lambda d: datetime.strptime(d, "%d.%m.%Y")
    )

    date_column = next(
        i for i, header in enumerate(headers)
        if latest_date in header
    )

    total = 0
    count = 0

    for row in table.find_all("tr"):

        cells = row.find_all(["td"])

        if len(cells) <= date_column:
            continue

        values = [
            cell.get_text(" ", strip=True)
            for cell in cells
        ]

        if len(values) < 3:
            continue

        home_market = values[1].strip()

        if home_market != "TLN":
            continue

        try:
            value = parse_number(
                values[date_column]
            )
        except ValueError:
            continue

        total += value
        count += 1

    if count == 0:
        raise ValueError(
            f"TLN ettevõtteid ei leitud: {selector_text}"
        )

    return latest_date, total, count


regulated_date, regulated, regulated_count = extract_market(
    "Regulated market shares"
)

first_date, first, first_count = extract_market(
    "First North shares"
)

if regulated_date != first_date:
    raise ValueError(
        "Turgude kuupäevad ei ühti"
    )

total = regulated + first

date_iso = datetime.strptime(
    regulated_date,
    "%d.%m.%Y"
).strftime("%Y-%m-%d")

result = {
    "period": date_iso,
    "value": round(total, 2),
    "value_bn": round(total / 1_000_000_000, 4),
    "regulated": round(regulated, 2),
    "first_north": round(first, 2),
    "companies": regulated_count + first_count,
    "source": "Nasdaq Baltic",
    "updated": datetime.now(
        timezone.utc
    ).isoformat()
}

Path("nasdaq.json").write_text(
    json.dumps(result, indent=2),
    encoding="utf-8"
)

print(json.dumps(result, indent=2))
