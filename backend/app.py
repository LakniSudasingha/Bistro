
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Sample menu data
menu_items = [
    {"id": 1, "name": "Burger", "price": 5.99},
    {"id": 2, "name": "Pizza", "price": 8.99},
    {"id": 3, "name": "Pasta", "price": 7.99},
    {"id": 4, "name": "Fried Rice", "price": 6.49},
    {"id": 5, "name": "Chicken Sandwich", "price": 5.49},
    {"id": 6, "name": "Cheese Kottu", "price": 7.25},
    {"id": 7, "name": "Ice Cream", "price": 3.50},
    {"id": 8, "name": "Milkshake", "price": 4.25},
    {"id": 9, "name": "French Fries", "price": 2.99},
    {"id": 10, "name": "Noodles", "price": 6.75}
]

# Store orders in memory
orders = []
order_id_counter = 1

@app.route('/')
def home():
    return "Backend is running!"

# Menu route
@app.route('/menu')
def menu():
    return jsonify(menu_items)

# Orders route (GET all orders)
@app.route('/orders', methods=['GET'])
def get_orders():
    return jsonify(orders)

# Add new order
@app.route('/orders', methods=['POST'])
def add_order():
    global order_id_counter
    data = request.get_json()
    item = data.get("item")
    quantity = data.get("quantity")

    # Create new order
    new_order = {"id": order_id_counter, "item": item, "quantity": quantity}
    orders.append(new_order)
    order_id_counter += 1
    return jsonify(new_order), 201

# Delete an order
@app.route('/orders/<int:order_id>', methods=['DELETE'])
def delete_order(order_id):
    global orders
    orders = [o for o in orders if o["id"] != order_id]
    return jsonify({"message": "Order deleted"})

if __name__ == '__main__':
    app.run(debug=True)
