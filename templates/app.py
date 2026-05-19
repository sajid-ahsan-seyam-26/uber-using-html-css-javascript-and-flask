from flask import Flask, render_template, request, jsonify
import random

app = Flask(__name__)

drivers = [
    "Rahim",
    "Karim",
    "Sakib",
    "Tanvir",
    "Nayeem"
]

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/book", methods=["POST"])
def book_ride():

    data = request.get_json()

    pickup = data.get("pickup")
    destination = data.get("destination")

    if pickup == "" or destination == "":
        return jsonify({
            "success": False,
            "message": "Please enter all fields"
        })

    fare = random.randint(100, 500)
    driver = random.choice(drivers)

    return jsonify({
        "success": True,
        "pickup": pickup,
        "destination": destination,
        "fare": fare,
        "driver": driver
    })


if __name__ == "__main__":
    app.run(debug=True)