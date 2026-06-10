const tableBody =
document.getElementById("tableBody");

const form =
document.getElementById("productForm");

/* render */

function renderProducts(){

    tableBody.innerHTML = "";

    products.forEach((product,index)=>{

        tableBody.innerHTML += `
            <tr>

                <td>${index + 1}</td>

                <td>${product.name}</td>

                <td>${product.category}</td>

                <td>
                    ${product.moTa} 
                </td>

                <td>

                    <span class="
                    ${product.status === "Đang triển khai"
                    ? "available"
                    : "out-stock"}
                    ">
                        ${product.status}
                    </span>

                </td>

            </tr>
        `;
    });
}

renderProducts();

/* submit */

form.addEventListener("submit",
function(e){

    e.preventDefault();

    let isValid = true;

    const name =
    document.getElementById(
        "productName"
    ).value.trim();

    const category =
    document.getElementById(
        "category"
    ).value;

    const moTa =
    document.getElementById(
        "address"
    ).value;

    const status =
    document.getElementById(
        "status"
    ).value;

    // reset errors

    document.getElementById(
        "name_error"
    ).textContent = "";

    document.getElementById(
        "category_error"
    ).textContent = "";

    document.getElementById(
        "address_error"
    ).textContent = "";

    // Validate name

    if(name === ""){
        document.getElementById(
            "address_error"
        ).textContent =
        "Product name is required.";

        isValid = false;
    }
    else if(name.length > 30){
        document.getElementById(
            "name_error"
        ).textContent =
        "Product name must not exceed 30 characters.";

        isValid = false;
    }

    // Validate category

    if(category === ""){
        document.getElementById(
            "category_error"
        ).textContent =
        "Please select a category.";

        isValid = false;
    }

    // address ko de trong

    if(moTa === ''){
        document.getElementById(
            "address_error"
        ).textContent =
        "MoTa is required.";

        isValid = false;
    }
    

    if(isValid){

        const newProduct = {
            id: products.length + 1,
            name,
            category,
            moTa,
            status
        };

        products.push(newProduct);

        renderProducts();

        form.reset();
    }

});