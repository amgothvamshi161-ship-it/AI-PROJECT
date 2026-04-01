from flask import Flask, redirect
from config import Config
from models.user import db

# import routes
from routes.auth import auth
from routes.assistant import assistant_route
from routes.admin import admin
from routes.api import api

app = Flask(__name__)
app.config.from_object(Config)
app.config.get('OPENAI_API_KEY')

# initialize database
db.init_app(app)

# ✅ register blueprints ONLY ONCE
app.register_blueprint(auth)
app.register_blueprint(assistant_route)
app.register_blueprint(admin)
app.register_blueprint(api)

# ✅ home route
@app.route("/")
def home():
    return redirect("/login")

# ✅ test route (for debugging)
@app.route("/test")
def test():
    return "Working"

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)