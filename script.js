cat > static/script.js <<'JS'
async function addRule() {
    const data = {
        ip: document.getElementById("ruleIP").value.trim(),
        port: document.getElementById("rulePort").value,
        protocol: document.getElementById("ruleProtocol").value,
        action: document.getElementById("ruleAction").value
    };

    if (!data.ip || !data.port || Number(data.port) < 1 || Number(data.port) > 65535) {
        alert("Enter a valid IP or * and port number!");
        return;
    }

    const response = await fetch("/add_rule", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });

    const result = await response.json();
    alert(result.message);
    loadRules();
}

async function simulateTraffic() {
    const data = {
        ip: document.getElementById("trafficIP").value.trim(),
        port: document.getElementById("trafficPort").value,
        protocol: document.getElementById("trafficProtocol").value
    };

    if (!data.ip || !data.port) {
        alert("Enter IP address and port!");
        return;
    }

    const response = await fetch("/simulate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });

    const result = await response.json();
    const output = document.getElementById("result");

    output.innerText = "Traffic Status: " + result.result;
    output.className = result.result.toLowerCase();
}

async function loadRules() {
    const response = await fetch("/rules");
    const rules = await response.json();

    const table = document.getElementById("rulesTable");
    table.innerHTML = "";

    rules.forEach((rule, index) => {
        const row = document.createElement("tr");

        [rule.ip, rule.port, rule.protocol, rule.action].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const cell = document.createElement("td");
        const button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = () => deleteRule(index);
        cell.appendChild(button);
        row.appendChild(cell);

        table.appendChild(row);
    });
}

async function deleteRule(index) {
    await fetch("/delete/" + index, {method: "DELETE"});
    loadRules();
}

loadRules();
JS
