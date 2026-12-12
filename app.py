from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

rules = []

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/add_rule", methods=["POST"])
def add_rule():
    data = request.json

    rule = {
        "ip": data["ip"],
        "port": int(data["port"]),
        "protocol": data["protocol"],
        "action": data["action"]
    }

    rules.append(rule)
    return jsonify({"message": "Rule added successfully", "rules": rules})

@app.route("/simulate", methods=["POST"])
def simulate():
    data = request.json

    ip = data["ip"]
    port = int(data["port"])
    protocol = data["protocol"]

    for rule in reversed(rules):
        ip_match = rule["ip"] == "*" or rule["ip"] == ip
        port_match = rule["port"] == port
        protocol_match = rule["protocol"] == "ANY" or rule["protocol"] == protocol

        if ip_match and port_match and protocol_match:
            return jsonify({
                "result": rule["action"].upper(),
                "matched_rule": rule
            })

    return jsonify({
        "result": "BLOCKED",
        "matched_rule": "Default policy"
    })

@app.route("/rules")
def get_rules():
    return jsonify(rules)

@app.route("/delete/<int:index>", methods=["DELETE"])
def delete_rule(index):
    if 0 <= index < len(rules):
        rules.pop(index)
        return jsonify({"message": "Rule deleted"})
    return jsonify({"message": "Rule not found"}), 404

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
