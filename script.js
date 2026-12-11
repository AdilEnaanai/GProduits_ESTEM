document.querySelector("#openModal").addEventListener("click", ()=> {
    document.querySelector("#productForm").style.display = "block";
});

document.querySelector("#cancelButton").addEventListener("click", ()=> {
    document.querySelector("#productForm").style.display = "none";
});

document.querySelector("#submitButton").addEventListener("click", (e)=> {
    e.preventDefault();
    const formData = new FormData(document.querySelector("#form"));
    const product = Object.fromEntries(formData.entries());
    const productList = document.querySelector("#productTableBody");
    //Créer une nouvelle ligne
    // ----------------------------------------------------------------------
    const newRow = document.createElement("tr");
    //Créer les cellules pour chaque propriété du produit
    // ----------------------------------------------------------------------
    const idCell = document.createElement("td");
    idCell.textContent = product.id;
    // ----------------------------------------------------------------------
    const designationCell = document.createElement("td");
    designationCell.textContent = product.designation;
    // ----------------------------------------------------------------------
    const priceCell = document.createElement("td");
    priceCell.textContent = product.prix;
    // ----------------------------------------------------------------------
    const quantityCell = document.createElement("td");
    quantityCell.textContent = product.quantite;
    // ----------------------------------------------------------------------
    newRow.appendChild(idCell);
    newRow.appendChild(designationCell);
    newRow.appendChild(priceCell);
    newRow.appendChild(quantityCell);
    // ----------------------------------------------------------------------
    productList.appendChild(newRow);
    document.querySelector("#productForm").style.display = "none";
})
