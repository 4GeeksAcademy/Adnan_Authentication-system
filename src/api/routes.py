"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Blueprint, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity

from api.models import db, User

api = Blueprint("api", __name__)

# Allow CORS requests to this API
CORS(api)


@api.route("/hello", methods=["POST", "GET"])
def handle_hello():
    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }
    return jsonify(response_body), 200


# -------------------------
# AUTH: Signup
# -------------------------
@api.route("/signup", methods=["POST"])
def signup():
    body = request.get_json(silent=True) or {}
    email = (body.get("email") or "").strip().lower()
    password = body.get("password") or ""

    if not email or "@" not in email:
        return jsonify({"msg": "Invalid email"}), 400

    if len(password) < 6:
        return jsonify({"msg": "Password must be at least 6 characters"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"msg": "User already exists"}), 409

    user = User()
    user.email = email
    user.set_password(password)  # hashes password into password_hash
    user.is_active = True

    db.session.add(user)
    db.session.commit()

    return jsonify({"msg": "User created"}), 201


# -------------------------
# AUTH: Login -> Token
# -------------------------
@api.route("/token", methods=["POST"])
def create_token():
    body = request.get_json(silent=True) or {}
    email = (body.get("email") or "").strip().lower()
    password = body.get("password") or ""

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({"msg": "Bad email or password"}), 401

    # IMPORTANT: identity must be a string for some flask-jwt-extended versions
    access_token = create_access_token(identity=str(user.id))

    return jsonify({
        "access_token": access_token,
        "user": user.serialize()
    }), 200


# -------------------------
# AUTH: Private (Protected)
# -------------------------
@api.route("/private", methods=["GET"])
@jwt_required()
def private():
    # identity was saved as a string, convert back to int for DB lookup
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)

    if not user:
        return jsonify({"msg": "User not found"}), 404

    return jsonify({
        "ok": True,
        "user": user.serialize()
    }), 200
