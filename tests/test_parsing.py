"""Pure parsing helpers."""

from custom_components.picnic_market.parsing import cart_summary, is_medicine, parse_products, short_name

from .conftest import cart, search_page, tile


def test_parse_search_tiles() -> None:
    products = parse_products(
        search_page(tile("s1", "x", 1), tile("s100001", "Milch", 109), tile("s100002", "Butter", 239, "2 für 4 €"))
    )
    assert [p["id"] for p in products] == ["s100001", "s100002"]
    milk, butter = products
    assert milk["price"] == 1.09
    assert milk["unit"] == "1 Stück"
    assert milk["image"].startswith("https://storefront-prod.de.picnicinternational.com/static/images/")
    assert milk["promo"] is False
    assert butter["promo"] is True
    assert butter["promo_label"] == "2 für 4 €"


def test_promotion_facet_marks_products() -> None:
    page = search_page(tile("s100001", "Milch", 109))
    page["facets"] = "{'promotion.promoted': ['s100001']}"
    assert parse_products(page)[0]["promo"] is True


def test_duplicates_are_merged() -> None:
    page = search_page(tile("s100001", "Milch", 109))
    page["body"]["extra"] = {"id": "s100001", "title": "geraten"}
    products = parse_products(page)
    assert len(products) == 1
    assert products[0]["name"] == "Milch"


def test_cart_summary() -> None:
    summary = cart_summary(cart(("s1", "Milch", 109, 2), ("s2", "Brot", 199, 1)))
    assert summary["count"] == 3
    assert summary["total"] == 4.17
    assert summary["lines"][0] == {
        "id": "s1",
        "name": "Milch",
        "unit": "1 Stück",
        "count": 2,
        "price": 2.18,
        "image": summary["lines"][0]["image"],
    }


def test_helpers() -> None:
    assert short_name("Gut&Günstig Penne (Hartweizen) 500 g") == "Gut&Günstig Penne"
    assert is_medicine("Ibuprofen 400 Tabletten")
    assert not is_medicine("Milch")
