
// Material Master Data

// Add by Prasad

let aMaterials = [
    {
        MaterialId: "MAT001",
        MaterialName: "Laptop",
        Stock: 50
    },
    {
        MaterialId: "MAT002",
        MaterialName: "Monitor",
        Stock: 100
    },
    {
        MaterialId: "MAT003",
        MaterialName: "Keyboard",
        Stock: 200
    },
    {
        MaterialId: "MAT004",
        MaterialName: "Mouse",
        Stock: 150
    }
];

// Purchase Order Items

let aPurchaseOrders = [];

// Get Material Details

document.getElementById("materialId").addEventListener("change", function () {

    let sMaterialId = this.value;

    let oMaterial = aMaterials.find(function (material) {
        return material.MaterialId === sMaterialId;
    });

    document.getElementById("materialName").value =
        oMaterial ? oMaterial.MaterialName : "";

});

// Add Material

function addMaterial() {

    let sMaterialId = document.getElementById("materialId").value;

    let iQuantity = Number(document.getElementById("quantity").value);

    let iPrice = Number(document.getElementById("price").value);

    let oMaterial = aMaterials.find(function (material) {
        return material.MaterialId === sMaterialId;
    });

    if (!oMaterial) {
        alert("Please select a material");
        return;
    }

    if (iQuantity <= 0 || !Number.isInteger(iQuantity)) {
        alert("Enter a valid quantity");
        return;
    }

    if (iPrice <= 0 || !Number.isFinite(iPrice)) {
        alert("Enter a valid unit price");
        return;
    }

    let iTotal = iQuantity * iPrice;

    let oPurchaseOrder = {
        MaterialId: sMaterialId,
        MaterialName: oMaterial.MaterialName,
        Quantity: iQuantity,
        Price: iPrice,
        TotalAmount: iTotal
    };

    aPurchaseOrders.push(oPurchaseOrder);

    displayMaterials();

    calculateTotal();

}

// Display Materials

function displayMaterials() {

    let oTable = document.getElementById("materialTable");

    oTable.innerHTML = "";

    aPurchaseOrders.forEach(function (material, index) {

        let oRow = document.createElement("tr");

        oRow.innerHTML = `
            <td>${material.MaterialId}</td>
            <td>${material.MaterialName}</td>
            <td>${material.Quantity}</td>
            <td>₹${material.Price}</td>
            <td>₹${material.TotalAmount}</td>
            <td>
                <button class="delete" onclick="deleteMaterial(${index})">
                    Delete
                </button>
            </td>
        `;

        oTable.appendChild(oRow);

    });

}

// Calculate Purchase Order Total

function calculateTotal() {

    let iTotalItems = aPurchaseOrders.length;

    let iTotalQuantity = aPurchaseOrders.reduce(function (total, material) {
        return total + material.Quantity;
    }, 0);

    let iTotalAmount = aPurchaseOrders.reduce(function (total, material) {
        return total + material.TotalAmount;
    }, 0);

    document.getElementById("totalItems").textContent = iTotalItems;

    document.getElementById("totalQuantity").textContent = iTotalQuantity;

    document.getElementById("totalAmount").textContent = iTotalAmount.toLocaleString("en-IN");

}

// Delete Material

function deleteMaterial(index) {

    aPurchaseOrders.splice(index, 1);

    displayMaterials();

    calculateTotal();

}

// Submit Purchase Order

function submitPO() {

    if (aPurchaseOrders.length === 0) {
        alert("Please add at least one material");
        return;
    }

    let sVendor = document.getElementById("vendor").value.trim();

    if (!sVendor) {
        alert("Please enter Vendor Name");
        return;
    }

    document.getElementById("message").textContent =
        "Purchase Order Submitted Successfully!";

    console.log("Purchase Order:", aPurchaseOrders);

}

// Reset Purchase Order

function resetPO() {

    aPurchaseOrders = [];

    displayMaterials();

    calculateTotal();

    document.getElementById("materialId").value = "";

    document.getElementById("materialName").value = "";

    document.getElementById("quantity").value = "";

    document.getElementById("price").value = "";

    document.getElementById("message").textContent = "";

}
