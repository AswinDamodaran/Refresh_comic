# backend/app/seed.py

from datetime import datetime, timedelta

from app.database import SessionLocal, engine, Base
from sqlalchemy import inspect, text

from app import models



# Rebuild tables if needed

Base.metadata.create_all(bind=engine)

db = SessionLocal()



def seed_database():

    print("Clearing old data...")

    # Clear existing comic data to avoid duplicate key conflicts

    db.query(models.ChapterPage).delete()

    db.query(models.Chapter).delete()

    db.query(models.Comic).delete()

    db.query(models.User).delete()

    db.commit()



    print("Creating users...")

    # 1. Seed Admin & Standard User

    admin = models.User(

        email="admin@comicverse.com",

        hashed_password="mockhashedpassword123",  # Replace with bcrypt hash later

        is_admin=True

    )

    user = models.User(

        email="reader@comicverse.com",

        hashed_password="mockhashedpassword123",

        is_admin=False

    )

    db.add_all([admin, user])

    db.commit()



    # High-res vertical panel placeholders

    mock_panels = [

        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop",

        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1000&auto=format&fit=crop",

        "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1000&auto=format&fit=crop",

        "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1000&auto=format&fit=crop",

        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1000&auto=format&fit=crop"

    ]



    # 2. Comics Dataset (Original 6 + 10 New = 16 Total)

    comics_data = [

        {

            "title": "Shadow Monarch: The Awakening",

            "description": "In a world where dimensional rifts unleashed monstrous entities, humanity's weakest E-rank hunter stumbles upon an occult dungeon quest granting him the forgotten art of necromancy.",

            "genre": "Action, Fantasy, System",

            "cover_image_url": "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop",

            "days_ago": 1,

            "chapters": [

                {"number": 1.0, "title": "The Dual Dungeon"},

                {"number": 2.0, "title": "Courage of the Weak"},

                {"number": 3.0, "title": "The Daily Quest"}

            ]

        },

        {

            "title": "Cyber Drift 2099",

            "description": "Neon streets, augmented syndicates, and high-stakes racing across the skyways of Neo-Shinjuku. An underground courier uncovers an AI core that every mega-corporation wants dead.",

            "genre": "Sci-Fi, Cyberpunk, Thriller",

            "cover_image_url": "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1600&auto=format&fit=crop",

            "days_ago": 2,

            "chapters": [

                {"number": 1.0, "title": "Neon Grid"},

                {"number": 2.0, "title": "Bounty Run"}

            ]

        },

        {

            "title": "Chronicles of the Celestial Blade",

            "description": "Betrayed by his master and stripped of his meridians, a fallen swordsman cultivates a taboo forbidden technique to rewrite his destiny across the martial realms.",

            "genre": "Murim, Martial Arts, Historical",

            "cover_image_url": "https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&auto=format&fit=crop",

            "days_ago": 3,

            "chapters": [

                {"number": 1.0, "title": "Severed Core"},

                {"number": 2.0, "title": "Breath of the Northern Mountain"},

                {"number": 3.0, "title": "The Blood Oath"}

            ]

        },

        {

            "title": "The Alchemist of Solitude",

            "description": "Exiled to the southern boundary forest for failing court exams, a young scholar discovers ancient botanical manuscripts that turn wild flora into legendary elixirs.",

            "genre": "Fantasy, Slice of Life, Adventure",

            "cover_image_url": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&auto=format&fit=crop",

            "days_ago": 4,

            "chapters": [

                {"number": 1.0, "title": "A Cabin in the Mist"},

                {"number": 2.0, "title": "Silverleaf Decoction"}

            ]

        },

        {

            "title": "Echoes from the Abyss",

            "description": "Deep-sea research rig Proteus goes silent at 8,000 meters. A rescue diver descends into darkness, only to realize the pressure isn't the only thing threatening to crush them.",

            "genre": "Horror, Mystery, Supernatural",

            "cover_image_url": "https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1600&auto=format&fit=crop",

            "days_ago": 5,

            "chapters": [

                {"number": 1.0, "title": "Descent to the Hadal Zone"},

                {"number": 2.0, "title": "Pressure Breach"}

            ]

        },

        {

            "title": "Level Zero Grandmaster",

            "description": "Every player in the global VRMMO gained combat stats—except him. With a locked combat level of 0, he maximizes hidden crafting, diplomacy, and terrain mechanics to outsmart top guilds.",

            "genre": "Comedy, Gaming, Adventure",

            "cover_image_url": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1600&auto=format&fit=crop",

            "days_ago": 6,

            "chapters": [

                {"number": 1.0, "title": "Character Creation Glitch"},

                {"number": 2.0, "title": "Wooden Spoon Supremacy"},

                {"number": 3.0, "title": "Auction House Bandit"}

            ]

        },

        {

            "title": "Villainess Protocol: Death is Not an Option",

            "description": "After a fatal coding sprint, a senior software architect awakens as Lady Evelyn—the primary antagonist doomed to be executed in an imperial otome novel. Armed with debugging logic, she systematically breaks the storyline to survive.",

            "genre": "Fantasy, Romance, Isekai",

            "cover_image_url": "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop",

            "days_ago": 7,

            "chapters": [

                {"number": 1.0, "title": "Execution Day: Refactored"},

                {"number": 2.0, "title": "The Crown Prince's Audit"},

                {"number": 3.0, "title": "Patch Note 1.0.1"}

            ]

        },

        {

            "title": "Iron Titan: Orbital Vanguard",

            "description": "Earth's atmosphere collapsed in 2180, forcing humanity onto lunar colonies. When orbital dreadnoughts emerge from deep space, a disgraced combat pilot is drafted into the cockpit of the last solar-class mechanized frame.",

            "genre": "Sci-Fi, Mecha, Action",

            "cover_image_url": "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop",

            "days_ago": 8,

            "chapters": [

                {"number": 1.0, "title": "Cold Launch Protocol"},

                {"number": 2.0, "title": "Debris Field Skirmish"}

            ]

        },

        {

            "title": "Midnight Coffee & Rainy Starlight",

            "description": "Tucked away in a quiet alley of Seoul, a late-night cafe opens only between 2:00 AM and 5:00 AM. A burnt-out freelance illustrator forms an unspoken ritual with a quiet classical pianist seeking forgotten melodies.",

            "genre": "Romance, Slice of Life, Drama",

            "cover_image_url": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&auto=format&fit=crop",

            "days_ago": 9,

            "chapters": [

                {"number": 1.0, "title": "The 3:00 AM Americano"},

                {"number": 2.0, "title": "Notes on Napkins"},

                {"number": 3.0, "title": "When the Rain Stops"}

            ]

        },

        {

            "title": "Ash & Ember: The Withered Continent",

            "description": "Centuries after the colossal Sun Wyrm scorched the world into ash wastes, nomadic scavengers trek across glass deserts. A lone tracker discovers an unhatched primal egg radiating life heat.",

            "genre": "Post-Apocalyptic, Fantasy, Survival",

            "cover_image_url": "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&auto=format&fit=crop",

            "days_ago": 10,

            "chapters": [

                {"number": 1.0, "title": "Sea of Vitrified Glass"},

                {"number": 2.0, "title": "The Heat Pulse"}

            ]

        },

        {

            "title": "Ghost Detective: Spectral Records",

            "description": "Private investigator Jinwoo died during an unclosed cold case—only to return as a bound phantom tied to the eccentric rookie detective who inherited his old office and notebook.",

            "genre": "Mystery, Supernatural, Comedy",

            "cover_image_url": "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1600&auto=format&fit=crop",

            "days_ago": 11,

            "chapters": [

                {"number": 1.0, "title": "A Room with Two Tenants"},

                {"number": 2.0, "title": "The Locked Room Phantom"},

                {"number": 3.0, "title": "Ectoplasmic Fingerprints"}

            ]

        },

        {

            "title": "Apex Striker: Blue Pitch",

            "description": "Kicked off his elite youth academy team for being too short, forward Min-hyuk adopts an aggressive, hyper-calculated counter-pressing style that catches the eye of an underground European scout.",

            "genre": "Sports, Shonen, Drama",

            "cover_image_url": "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1600&auto=format&fit=crop",

            "days_ago": 12,

            "chapters": [

                {"number": 1.0, "title": "The Last Cut"},

                {"number": 2.0, "title": "Underground Tryouts"}

            ]

        },

        {

            "title": "Bloodborne Sovereign",

            "description": "Under the pale twin moons of Val-Khor, vampire houses rule the lower districts from towering Gothic spires. When an outcast dhampir is sentenced to the Silver Colosseum, he awakens dormant bloodline runes.",

            "genre": "Dark Fantasy, Action, Supernatural",

            "cover_image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1519074069444-1ba4eae16e3c?w=1600&auto=format&fit=crop",

            "days_ago": 13,

            "chapters": [

                {"number": 1.0, "title": "Chains of Silver"},

                {"number": 2.0, "title": "Crimson Resonance"},

                {"number": 3.0, "title": "The Sanguine Throne"}

            ]

        },

        {

            "title": "The Reincarnated Demon King is a Barista",

            "description": "After an apocalyptic clash with the Saintess, Demon King Malakor is sealed away—only to reawaken in suburban Tokyo as a twenty-something barista handling latte art, demanding customers, and a rogue familiar.",

            "genre": "Comedy, Fantasy, Slice of Life",

            "cover_image_url": "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1497636577773-f1231844b336?w=1600&auto=format&fit=crop",

            "days_ago": 14,

            "chapters": [

                {"number": 1.0, "title": "Dark Magic and Oat Milk"},

                {"number": 2.0, "title": "The Saintess Orders Pour-Over"}

            ]

        },

        {

            "title": "Neon Ronin: Zero Tolerance",

            "description": "Bounty hunter Kage operates in the black market sector beneath the stratospheric mega-corporations. Equipped with a high-frequency carbon blade and cybernetic reflexes, he takes contracts that the law can't touch.",

            "genre": "Cyberpunk, Action, Thriller",

            "cover_image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1515260268569-9271009adfdb?w=1600&auto=format&fit=crop",

            "days_ago": 15,

            "chapters": [

                {"number": 1.0, "title": "Steel and Circuit"},

                {"number": 2.0, "title": "Sub-Level 40 Slaughter"},

                {"number": 3.0, "title": "The Corporate Hit"}

            ]

        },

        {

            "title": "Rune Crafter of the Forgotten Forge",

            "description": "When an excavation team uncovers the subterranean ruins of the First Dwarven Kingdom, a student apprentice deciphers lost runic metallurgy that allows mortal steel to slice through divine beasts.",

            "genre": "Fantasy, Adventure, Crafting",

            "cover_image_url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop",

            "banner_image_url": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&auto=format&fit=crop",

            "days_ago": 16,

            "chapters": [

                {"number": 1.0, "title": "Hammer Strike at Dawn"},

                {"number": 2.0, "title": "The Mithril Inscription"}

            ]

        }

    ]



    print("Seeding comics and chapters...")

    for item in comics_data:

        timestamp = datetime.utcnow() - timedelta(days=item["days_ago"])

        comic = models.Comic(

            title=item["title"],

            description=item["description"],

            genre=item["genre"],

            cover_image_url=item["cover_image_url"],

            banner_image_url=item["banner_image_url"],

            created_at=timestamp,

            updated_at=timestamp

        )

        db.add(comic)

        db.commit()

        db.refresh(comic)



        for ch in item["chapters"]:

            chapter = models.Chapter(

                comic_id=comic.id,

                chapter_number=ch["number"],

                title=ch["title"],

                created_at=timestamp

            )

            db.add(chapter)

            db.commit()

            db.refresh(chapter)



            # Assign 4 pages to each chapter

            for idx, panel_url in enumerate(mock_panels[:4], start=1):

                page = models.ChapterPage(

                    chapter_id=chapter.id,

                    page_number=idx,

                    image_url=panel_url

                )

                db.add(page)

            db.commit()



    print(f"Successfully seeded {len(comics_data)} comics and their chapters!")

    db.close()



if __name__ == "__main__":

    seed_database()