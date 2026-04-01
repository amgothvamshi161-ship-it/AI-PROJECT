from flask import Blueprint, render_template
from models.user import User, History

admin = Blueprint("admin", __name__)

@admin.route("/admin")
def dashboard():
    users = User.query.all()
    history = History.query.all()
    return render_template("admin.html", users=users, history=history)