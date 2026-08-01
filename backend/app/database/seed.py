import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(__file__))))

from app.database.session import SessionLocal
from app.database.database import engine
from app.database.base import Base
from app.core.security import get_password_hash
from app.models import (
    User, ArtisanProfile, ArtisanGallery,
    Category, Product, ProductGallery, Material,
    DocumentaryStory, StoryChapter, ChapterMedia, HeritageTimeline,
    Certificate
)

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        # 1. Clear existing data
        db.query(Certificate).delete()
        db.query(ChapterMedia).delete()
        db.query(StoryChapter).delete()
        db.query(DocumentaryStory).delete()
        db.query(HeritageTimeline).delete()
        db.query(ProductGallery).delete()
        db.query(Product).delete()
        db.query(Category).delete()
        db.query(Material).delete()
        db.query(ArtisanGallery).delete()
        db.query(ArtisanProfile).delete()
        db.query(User).delete()
        db.commit()

        print("Seeding GLIMMER Database...")

        # 2. Seed Users & Master Artisans
        password = get_password_hash("password123")

        sharu_user = User(
            full_name="Master Sharu",
            email="sharu@glimmer.in",
            password_hash=password,
            role="ARTISAN",
            district="Swamimalai",
            profile_image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
            is_verified=True,
        )
        hema_user = User(
            full_name="Master Hema",
            email="hema@glimmer.in",
            password_hash=password,
            role="ARTISAN",
            district="Thanjavur",
            profile_image="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80",
            is_verified=True,
        )
        arjun_user = User(
            full_name="Arjun V.",
            email="arjun@example.com",
            password_hash=password,
            role="BUYER",
            district="Chennai",
            is_verified=True,
        )
        db.add_all([sharu_user, hema_user, arjun_user])
        db.commit()

        # 3. Seed Artisan Profiles
        sharu_profile = ArtisanProfile(
            user_id=sharu_user.id,
            biography="5th generation Master Sthapathi preserving ancient lost-wax Panchaloha bronze icon casting along the Kaveri riverbank.",
            experience_years=25,
            specialization="Lost-Wax Bronze & Teak Carving",
            workshop_name="Swamimalai Heritage Guild",
            workshop_location="Riverbank Guild Road, Swamimalai, Thanjavur District",
            heritage_generation="5th Generation Sthapathi",
            awards="National Shilp Guru Award 2021",
            verified=True,
            featured=True,
        )
        hema_profile = ArtisanProfile(
            user_id=hema_user.id,
            biography="4th generation master artist creating museum-grade 22k gold leaf devotional panels and Korvai silk weaving.",
            experience_years=20,
            specialization="Thanjavur Gold Foil & Korvai Weaving",
            workshop_name="Thanjavur Palace Guild Studio",
            workshop_location="Palace Precinct, Thanjavur",
            heritage_generation="4th Generation Master Artist",
            awards="State Craftsman Award 2019",
            verified=True,
            featured=True,
        )
        db.add_all([sharu_profile, hema_profile])
        db.commit()

        # 4. Seed Categories
        cat_paintings = Category(name="Thanjavur Gold Paintings", slug="paintings", description="22k Gold leaf devotional art")
        cat_bronze = Category(name="Swamimalai Bronze Sculptures", slug="bronze", description="Lost-wax Panchaloha icons")
        cat_silk = Category(name="Kanchipuram Temple Silk", slug="silk", description="Korvai handloom silk sarees")
        cat_jewellery = Category(name="Temple Jewellery", slug="jewellery", description="Hand-embossed Kemp stone jewellery")
        cat_woodwork = Category(name="Chettinad Woodwork", slug="woodwork", description="Burma teak carved furniture")
        cat_mat = Category(name="Pattamadai Grass Mats", slug="mats", description="Fine Korai grass woven mats")
        db.add_all([cat_paintings, cat_bronze, cat_silk, cat_jewellery, cat_woodwork, cat_mat])
        db.commit()

        # 5. Seed Flagship Products
        p1 = Product(
            artisan_profile_id=hema_profile.id,
            category_id=cat_paintings.id,
            title="Thanjavur Royal Saraswati 22k Gold Foil Painting",
            slug="thanjavur-royal-saraswati-22k-gold-foil-painting",
            short_description="Museum-grade 22-karat unadulterated gold leaf devotional panel hand-burnished over limestone gesso.",
            detailed_description="Hand-crafted over 45 days inside the Thanjavur Palace precinct using unadulterated 22-karat gold foil leaf over relief limestone gesso on seasoned jackwood canvas.",
            price=85000.0,
            district="Thanjavur",
            crafting_time="45 Days",
            stock=3,
            featured=True,
            status="ACTIVE",
        )
        p2 = Product(
            artisan_profile_id=sharu_profile.id,
            category_id=cat_bronze.id,
            title="Swamimalai Panchaloha Lord Nataraja Bronze Sculpture",
            slug="swamimalai-panchaloha-lord-nataraja-bronze-sculpture",
            short_description="Sacred lost-wax five-metal bronze icon cast strictly in accordance with ancient Shilpa Shastras.",
            detailed_description="Panchaloha (copper, brass, lead, silver, gold) cast using Kaveri riverbed clay wax molds.",
            price=120000.0,
            district="Swamimalai",
            crafting_time="60 Days",
            stock=2,
            featured=True,
            status="ACTIVE",
        )
        db.add_all([p1, p2])
        db.commit()

        # 6. Seed Product Gallery
        g1 = ProductGallery(product_id=p1.id, image_url="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80", image_type="HERO", display_order=1)
        g2 = ProductGallery(product_id=p2.id, image_url="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80", image_type="HERO", display_order=1)
        db.add_all([g1, g2])
        db.commit()

        # 7. Seed Documentary Story
        story1 = DocumentaryStory(
            product_id=p1.id,
            title="The Sacred Legacy of Thanjavur Gold Gesso Artistry",
            introduction="Thanjavur painting originated during the 16th century under Nayak court patronage.",
            origin="Court of Thanjavur Nayaks",
            historical_summary="Maratha Kings refined gesso relief gilding with Jaipur gemstones.",
        )
        db.add(story1)
        db.commit()

        c1 = StoryChapter(
            story_id=story1.id,
            title="Selecting Seasoned Jackwood Canvas",
            order_number=1,
            narrative="Selecting knot-free jackwood timber seasoned naturally under riverbank shade.",
            estimated_reading_time="3 Mins",
        )
        c2 = StoryChapter(
            story_id=story1.id,
            title="Burnishing 22-Karat Gold Leaf",
            order_number=2,
            narrative="Carefully placing pure 22k gold foil leaves over relief limestone gesso.",
            estimated_reading_time="4 Mins",
        )
        db.add_all([c1, c2])
        db.commit()

        # 8. Seed Heritage Timeline
        t1 = HeritageTimeline(
            year="1200 AD",
            title="🏛️ Chola Dynasty & Lost-Wax Bronze Guilds",
            short_story="Under Emperor Raja Raja Chola I, lost-wax bronze icon casting achieved divine canon in Swamimalai.",
            background="The Chola monarchs commissioned grand temple icons guided strictly by Shilpa Shastras.",
            cultural_importance="Enshrined in South Indian temples representing cosmic energy.",
            royal_patronage="Patronized by Chola royal courts with land grants.",
            image_url="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80",
            display_order=1,
        )
        t2 = HeritageTimeline(
            year="1600 AD",
            title="🎨 Nayak Dynasty & Gesso Embossing",
            short_story="The Nayak Rulers established royal court artisan guilds, introducing limestone gesso relief embossing and pure gold foil leaf gilding.",
            background="Court painters developed thick limestone gesso relief to sculpt 3D ornamentation.",
            cultural_importance="Devotional panels created for royal temple altars in Thanjavur and Madurai.",
            royal_patronage="Nayak rulers provided jackwood timber and gold sheets.",
            image_url="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=400&q=80",
            display_order=2,
        )
        db.add_all([t1, t2])
        db.commit()

        # 9. Seed Certificate
        cert1 = Certificate(
            product_id=p1.id,
            certificate_number="GLM-CERT-2026-THJ001",
            gi_number="GI-TAG-TN-048",
            qr_code_url="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GLM-CERT-2026-THJ001",
            signature_url="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=200&q=80",
        )
        db.add(cert1)
        db.commit()

        print("Database Seeded Successfully!")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
