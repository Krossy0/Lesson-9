const url = "http://localhost:3000/cars";
const form = document.forms["CarForm"];

function sendRequest(method, url, body = null) {
    return fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: body ? JSON.stringify(body) : null
    }).then(response => response.json());
}
function SetResult(data) {
    const result = document.getElementById("result");

    result.innerHTML = "";

    data.forEach(car => {
        result.innerHTML += `
            <div>
                <h3>${car.model}</h3>
                <p>ID: ${car.id}</p>
                <p>Vendor: ${car.vendor}</p>
                <p>Year: ${car.year}</p>
                <p>Engine: ${car.engine}</p>
                <p>Horse Power: ${car.horsePower}</p>

                <button onclick="EditCar('${car.id}')">Edit</button>
                <button onclick="DeleteCar('${car.id}')">Delete</button>
            </div>
            <hr>
        `;
    });
}

function GetAll() {
    sendRequest("GET", url)
        .then(data => SetResult(data));
}

function CreateNew(car) {
    sendRequest("POST", url, car)
        .then(() => {
            form.reset();
            GetAll();
        });
}

function EditCar(id) {
    sendRequest("GET", `${url}/${id}`)
        .then(car => {
            form.elements["id"].value = car.id;
            form.elements["model"].value = car.model;
            form.elements["vendor"].value = car.vendor;
            form.elements["year"].value = car.year;
            form.elements["engine"].value = car.engine;
            form.elements["horsePower"].value = car.horsePower;

            document.getElementById("submit").textContent = "Update";
        });
}

function DeleteCar(id) {
    let answer = confirm("Are you sure you want to delete this car?");

    if (answer) {
        sendRequest("DELETE", `${url}/${id}`)
            .then(() => GetAll());
    }
}

function OnSubmit(event) {
    event.preventDefault();

    let car = {
        model: form.elements["model"].value,
        vendor: form.elements["vendor"].value,
        year: Number(form.elements["year"].value),
        engine: Number(form.elements["engine"].value),
        horsePower: Number(form.elements["horsePower"].value)
    };

    let id = form.elements["id"].value;

    if (id) {
        car.id = id;

        sendRequest("PUT", `${url}/${id}`, car)
            .then(() => {
                form.reset();
                document.getElementById("submit").textContent = "Create";
                GetAll();
            });
    }
    else {
        CreateNew(car);
    }
}
function CancelForm() {
    form.reset();

    document.getElementById("submit").textContent = "Create";
}

GetAll();
