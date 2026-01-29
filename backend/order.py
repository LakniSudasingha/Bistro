# orders.py
from menu import menu

class Order:
    def __init__(self, items=None):
        self.items = items or []
        self.total = 0
        self.unavailable = []
        self.process_items()

    def process_items(self):
        for name in self.items:
            key = name.title()
            if key in menu:
                self.total += menu[key]
            else:
                self.unavailable.append(name)

    def as_dict(self):
        return {
            "items": self.items,
            "total": self.total,
            "unavailable": self.unavailable
        }
