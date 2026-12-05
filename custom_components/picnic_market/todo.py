"""The pantry as a todo list – so voice assistants and the todo panel can use it too.

* Add "Milch" → lands in the first location.
* Tick an item off → it is used up and leaves the pantry.
* The description shows amount and place, e.g. ``2× · Fridge · Door``.
"""

from __future__ import annotations

from homeassistant.components.todo import TodoItem, TodoItemStatus, TodoListEntity, TodoListEntityFeature
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import PicnicMarketConfigEntry
from .const import PANTRY_STATUS_EMPTY, PANTRY_STATUS_LOW
from .entity import PicnicMarketEntity

STATUS_TEXT = {
    "en": {PANTRY_STATUS_LOW: "low", PANTRY_STATUS_EMPTY: "empty", "ordered": "ordered"},
    "de": {PANTRY_STATUS_LOW: "knapp", PANTRY_STATUS_EMPTY: "leer", "ordered": "bestellt"},
    "nl": {PANTRY_STATUS_LOW: "bijna op", PANTRY_STATUS_EMPTY: "op", "ordered": "besteld"},
}


async def async_setup_entry(
    hass: HomeAssistant, entry: PicnicMarketConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    async_add_entities([PantryTodo(entry.runtime_data, "pantry")])


class PantryTodo(PicnicMarketEntity, TodoListEntity):
    """All pantry items as one todo list."""

    _attr_supported_features = (
        TodoListEntityFeature.CREATE_TODO_ITEM
        | TodoListEntityFeature.UPDATE_TODO_ITEM
        | TodoListEntityFeature.DELETE_TODO_ITEM
        | TodoListEntityFeature.SET_DESCRIPTION_ON_ITEM
    )

    @property
    def todo_items(self) -> list[TodoItem]:
        items = []
        texts = STATUS_TEXT.get(self.hass.config.language[:2], STATUS_TEXT["en"])
        for item in self.market.data["pantry"]:
            parts = [
                f"{item.get('qty', 1)}×",
                item.get("location"),
                item.get("compartment"),
                texts.get(item.get("status", "")),
            ]
            items.append(
                TodoItem(
                    uid=item["uid"],
                    summary=item["name"],
                    description=" · ".join(p for p in parts if p),
                    status=TodoItemStatus.NEEDS_ACTION,
                )
            )
        return items

    async def async_create_todo_item(self, item: TodoItem) -> None:
        self.market.pantry_add({"name": item.summary})

    async def async_update_todo_item(self, item: TodoItem) -> None:
        if item.status == TodoItemStatus.COMPLETED:
            self.market.pantry_remove(item.uid)
            return
        if item.summary:
            self.market.pantry_update(item.uid, {"name": item.summary})

    async def async_delete_todo_items(self, uids: list[str]) -> None:
        for uid in uids:
            self.market.pantry_remove(uid)
