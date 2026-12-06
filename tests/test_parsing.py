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


def test_library_search_result_keeps_promotion_label() -> None:
    """The Picnic library flattens tiles; the label lives in the raw tile, deep in the page."""
    from python_picnic_api2.models.search import SearchResult

    from custom_components.picnic_market.parsing import debug_tiles

    promo_tile = {
        "type": "SELLING_UNIT_TILE",
        "sellingUnit": {"id": "s4000", "name": "Ritter Sport Nugat", "display_price": 199, "unit_quantity": "100g"},
        "content": {"child": {"children": [{"child": {"markdown": "2 für 3€"}}]}},
    }
    plain_tile = {
        "type": "SELLING_UNIT_TILE",
        "sellingUnit": {"id": "s4001", "name": "Milka Alpenmilch", "display_price": 149, "unit_quantity": "90g"},
    }
    child: dict = {"children": [promo_tile, plain_tile]}
    for _ in range(25):  # real pages nest their tiles far deeper than the model fields
        child = {"child": child}
    result = SearchResult.from_page({"body": {"child": child}})

    products = {p["id"]: p for p in parse_products(result)}
    assert list(products) == ["s4000", "s4001"]
    assert products["s4000"]["promo"] is True
    assert products["s4000"]["promo_label"] == "2 für 3€"
    assert products["s4001"]["promo"] is False
    tiles = debug_tiles(result)
    assert tiles[0]["product"] == "s4000"
    assert "2 für 3€" in str(tiles[0]["tile"])
    context = next(t["context"] for t in tiles if "context" in t)
    assert context["product"] == "s4000" and context["mentions"]


def test_drawn_tile_gives_label_and_regular_price() -> None:
    """Picnic draws label and crossed-out price around the product; its facet says what is on offer."""

    def wrapper(pid: str, name: str, price: int, *texts: str) -> dict:
        return {
            "type": "PML",
            "id": f"selling-unit-{pid}-tile",
            "content": {"type": "SELLING_UNIT_TILE", "sellingUnit": {"id": pid, "name": name, "display_price": price}},
            "pml": {"component": {"children": [{"markdown": text} for text in texts]}},
        }

    page = {
        "body": {
            "child": {
                "state": {"sellingUnitIdsByFacetIds": "'promotion.promoted': ['s50000', 's50002']"},
                "children": [
                    wrapper("s50000", "Ritter Sport Nugat", 199, "#(#333333)1.99#", "~~2.49~~", "#(#D9001A)-20%#"),
                    wrapper("s50001", "Milka Alpenmilch", 149, "1.49", "14.90 €/kg"),
                    wrapper("s50002", "Lindt Excellence", 299, "2.99"),
                ],
            }
        }
    }
    products = {p["id"]: p for p in parse_products(page)}
    assert products["s50000"]["promo"] is True
    assert products["s50000"]["promo_label"] == "-20%"
    assert (products["s50000"]["promo_price"], products["s50000"]["regular_price"]) == (1.99, 2.49)
    assert products["s50001"]["promo"] is False and products["s50001"].get("regular_price") is None
    assert products["s50002"]["promo"] is True and products["s50002"]["promo_label"] is None


def test_real_picnic_tile_texts() -> None:
    """Texts as Picnic DE really draws them (seen 2026-12-06)."""
    from custom_components.picnic_market.parsing import promotion_from_wrapper

    def drawn(*texts: str) -> dict:
        return {"pml": {"component": {"children": [{"markdown": t} for t in texts]}}}

    multi = promotion_from_wrapper(
        drawn("2+1 gratis", "Alpenmilch", ">", "1.99", "Ritter Sport", "100g", "€19.90/kg"), 199
    )
    assert multi["promo_label"] == "2+1 gratis" and "regular_price" not in multi
    crossed = promotion_from_wrapper(drawn("Mozzarella", "1.49", "1.99", "125g", "€11.92/kg"), 149)
    assert (crossed["promo_price"], crossed["regular_price"], crossed["promo_label"]) == (1.49, 1.99, "-25%")
    # "Fettreduziert" is a product property, not an offer.
    plain = promotion_from_wrapper(drawn("Fettreduziert", "Gouda Leicht", "1.99", "200g", "€9.95/kg"), 199)
    assert plain["promo"] is False and plain["promo_label"] is None
