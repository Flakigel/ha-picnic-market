"""Sensors: staples, matching offers and pantry items running low."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorEntityDescription, SensorStateClass
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import PicnicMarketConfigEntry
from .const import PANTRY_STATUS_EMPTY, PANTRY_STATUS_LOW
from .entity import PicnicMarketEntity
from .manager import PicnicMarket


@dataclass(frozen=True, kw_only=True)
class MarketSensorDescription(SensorEntityDescription):
    value: Callable[[PicnicMarket], int]
    attributes: Callable[[PicnicMarket], dict[str, Any]]


def _low(market: PicnicMarket) -> list[dict[str, Any]]:
    return [i for i in market.data["pantry"] if i.get("status") in (PANTRY_STATUS_LOW, PANTRY_STATUS_EMPTY)]


SENSORS: tuple[MarketSensorDescription, ...] = (
    MarketSensorDescription(
        key="staples",
        state_class=SensorStateClass.MEASUREMENT,
        value=lambda m: len(m.snapshot()["staples"]),
        attributes=lambda m: {"updated": m.data["staples_updated"], "staples": m.snapshot()["staples"]},
    ),
    MarketSensorDescription(
        key="offers",
        state_class=SensorStateClass.MEASUREMENT,
        value=lambda m: len(m.data["offers"]),
        attributes=lambda m: {
            "updated": m.data["offers_updated"],
            "failed": m.data["offers_failed"],
            "saving": round(sum(o.get("saving") or 0 for o in m.data["offers"]), 2),
            "offers": m.data["offers"],
        },
    ),
    MarketSensorDescription(
        key="pantry_low",
        state_class=SensorStateClass.MEASUREMENT,
        value=lambda m: len(_low(m)),
        attributes=lambda m: {
            "items": [{"name": i["name"], "status": i.get("status"), "location": i.get("location")} for i in _low(m)]
        },
    ),
)


async def async_setup_entry(
    hass: HomeAssistant, entry: PicnicMarketConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    async_add_entities(MarketSensor(entry.runtime_data, description) for description in SENSORS)


class MarketSensor(PicnicMarketEntity, SensorEntity):
    """Count with the full list as attribute (attributes are not recorded)."""

    entity_description: MarketSensorDescription
    _unrecorded_attributes = frozenset({"staples", "offers", "items"})

    def __init__(self, market: PicnicMarket, description: MarketSensorDescription) -> None:
        super().__init__(market, description.key)
        self.entity_description = description

    @property
    def native_value(self) -> int:
        return self.entity_description.value(self.market)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self.entity_description.attributes(self.market)
