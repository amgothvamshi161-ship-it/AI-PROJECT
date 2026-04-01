from flask import Blueprint, render_template, session, redirect

# ✅ DEFINE BLUEPRINT FIRST
assistant_route = Blueprint("assistant_route", __name__)

# ✅ ROUTES AFTER DEFINITION
@assistant_route.route("/dashboard")
def dashboard():
    if "user_id" not in session:
        return redirect("/login")
    
    return render_template("dashboard.html")