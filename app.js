let selected = {};
let orderId = parseInt(localStorage.getItem("orderCounter")) || 1;

const foods = {
    lunch: [
        {name:"BEYAYNET",price:80},{name:"SILS",price:80},{name:"KEY MISR",price:80}
    ],
    dinner:[
        {name:"BEYAYNET",price:80},{name:"SILS",price:80},{name:"KEY MISR",price:80}
    ]
};

// ---------- Navigation ----------
function openMenu(type){
    localStorage.setItem("menuType", type);
    window.location.href = type+".html";
}

// ---------- Reports ----------
function openReport(type){
    localStorage.setItem("reportType", type);
    window.location.href = "report.html";
}

// ---------- Total Income ----------
function updateTotalIncome(){
    let orders=JSON.parse(localStorage.getItem("orders"))||[];
    let total = orders.reduce((acc,o)=>acc+o.total,0);
    document.getElementById("totalIncome").innerText="Total Income: "+total+" birr";
}

updateTotalIncome();