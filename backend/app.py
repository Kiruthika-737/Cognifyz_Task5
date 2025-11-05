from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

items = []

@app.route('/')
def home():
    return jsonify({"message": "Backend is running successfully!"})

@app.route('/items', methods=['GET'])
def get_items():
    return jsonify(items)

@app.route('/items', methods=['POST'])
def add_item():
    data = request.get_json()
    items.append(data)
    return jsonify({"message": "Item added successfully!", "items": items})

if __name__ == '__main__':
    app.run(debug=True)
