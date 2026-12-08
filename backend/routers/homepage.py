from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from models.models import HomepageContent
from schemas.schemas import HomepageContentOut, HomepageContentBulkUpdate
from services.auth_service import get_current_admin

router = APIRouter(prefix="/homepage", tags=["Homepage"])

DEFAULT_CONTENT = {
    "hero_title": "HD",
    "hero_subtitle": "Hugues-Devallois",
    "tagline": "Ingénieur de systèmes. Auteur d’histoires.",
    "tagline_en": "Engineer of Systems. Writer of Stories.",
    "hero_intro": "Je conçois des logiciels qui fonctionnent et j’écris des histoires qui comptent. Deux métiers. Une vision.",
    "hero_intro_en": "I build software that works and write stories that matter. Two crafts. One vision.",
    "about_text": "J’évolue à la croisée de la logique et de l’imagination. Le jour, je conçois des systèmes qui résolvent de vrais problèmes avec un code propre et évolutif. La nuit, j’écris des récits qui explorent ce que signifie être humain. Cette dualité n’est pas une contradiction : c’est la source de tout ce que je crée. Chaque système que je construis raconte une histoire. Chaque histoire que j’écris suit un système.",
    "about_text_en": "I exist at the intersection of logic and imagination. By day, I architect systems that solve real problems with clean, scalable code. By night, I craft narratives that explore what it means to be human. This duality isn't a contradiction — it's the source of everything I create. Every system I build tells a story. Every story I write follows a system.",
    "contact_message": "Construisons quelque chose — ou racontons une histoire ensemble.",
    "contact_message_en": "Let's build something — or tell a story together.",
    "email": "contact@hugues-devallois.com",
    "whatsapp": "+33600000000",
}


# Keys that exist in French (`<key>`) and English (`<key>_en`)
TRANSLATABLE_KEYS = ["tagline", "hero_intro", "about_text", "contact_message"]

# English texts that older versions stored in the French keys (before translation existed)
LEGACY_ENGLISH_DEFAULTS = {
    "tagline": {"Engineer of Systems. Writer of Stories."},
    "hero_intro": {"I build software that works and write stories that matter. Two crafts. One vision."},
    "about_text": {
        "I exist at the intersection of logic and imagination. By day, I architect systems that solve real problems. By night, I craft stories that explore what it means to be human. This duality isn't a contradiction — it's the source of everything I create.",
        "I exist at the intersection of logic and imagination. By day, I architect systems that solve real problems with clean, scalable code. By night, I craft narratives that explore what it means to be human. This duality isn't a contradiction — it's the source of everything I create. Every system I build tells a story. Every story I write follows a system.",
    },
    "contact_message": {"Let's build something — or tell a story together."},
}


def _upgrade_to_bilingual(db: Session, items: List[HomepageContent]) -> bool:
    """Gives content saved before translation existed its English variant.

    When `<key>_en` is missing, the current value becomes the English text. When the
    French key still holds one of the old English defaults, it gets the French default.
    Returns True when something changed.
    """
    by_key = {item.key: item for item in items}
    changed = False
    for key in TRANSLATABLE_KEYS:
        current = by_key.get(key)
        if current is None:
            continue
        if f"{key}_en" not in by_key:
            db.add(HomepageContent(key=f"{key}_en", value=current.value))
            changed = True
        if (current.value or "").strip() in LEGACY_ENGLISH_DEFAULTS.get(key, set()):
            current.value = DEFAULT_CONTENT[key]
            changed = True
    if changed:
        db.commit()
    return changed


@router.get("", response_model=List[HomepageContentOut])
def get_homepage_content(db: Session = Depends(get_db)):
    items = db.query(HomepageContent).all()

    # Seed defaults if empty
    if not items:
        for key, value in DEFAULT_CONTENT.items():
            item = HomepageContent(key=key, value=value)
            db.add(item)
        db.commit()
        items = db.query(HomepageContent).all()
    elif _upgrade_to_bilingual(db, items):
        items = db.query(HomepageContent).all()

    return items


@router.put("", response_model=List[HomepageContentOut])
def update_homepage_content(
    data: HomepageContentBulkUpdate,
    db: Session = Depends(get_db),
    _=Depends(get_current_admin)
):
    for item in data.items:
        existing = db.query(HomepageContent).filter(HomepageContent.key == item.key).first()
        if existing:
            existing.value = item.value
        else:
            db.add(HomepageContent(key=item.key, value=item.value))
    db.commit()
    return db.query(HomepageContent).all()
