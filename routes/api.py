from flask import Blueprint, request, jsonify
from utils.ai import ask_ai

api = Blueprint("api", __name__)

@api.route("/assistant", methods=["POST"])
def assistant():
    data = request.get_json()
    message = data.get("message")

    reply = ask_ai(message)

    return jsonify({"reply": reply})