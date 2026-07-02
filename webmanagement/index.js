let quanLy =
    new ProductManager();

// Dashboard
function capNhatDashboard() {

    document.getElementById(
        "tongSP"
    ).innerText =
        quanLy.layDanhSach().length;

    document.getElementById(
        "tongSL"
    ).innerText =
        quanLy.tongSoLuong();

    document.getElementById(
        "tongTien"
    ).innerText =
        quanLy.tongTien() + " VNĐ";
}

// Form thêm
function hienThiFormThem() {

    document.getElementById(
        "main"
    ).innerHTML = `

    <h2>Thêm sản phẩm</h2>

    <input id="id" placeholder="ID">

    <input id="name" placeholder="Tên">

    <input id="price" placeholder="Giá">

    <input id="quantity"
           placeholder="Số lượng">

    <input id="category"
           placeholder="Danh mục">

    <input id="img"
           placeholder="Link ảnh">

    <br><br>

    <button onclick="themSanPham()">
        Thêm
    </button>
    `;
}

// Thêm
function themSanPham() {

    let product =
        new Product(
            document.getElementById("id").value,
            document.getElementById("name").value,
            Number(document.getElementById("price").value),
            Number(document.getElementById("quantity").value),
            document.getElementById("category").value,
            document.getElementById("img").value
        );

    quanLy.themSanPham(product);

    hienThiHome();
}

// Form sửa
function hienThiFormSua(id) {

    let product =
        quanLy.layThongTin(id);

    document.getElementById(
        "main"
    ).innerHTML = `

    <h2>Sửa sản phẩm</h2>

    <input value="${product.id}"
           readonly>

    <input id="name"
           value="${product.name}">

    <input id="price"
           value="${product.price}">

    <input id="quantity"
           value="${product.quantity}">

    <input id="category"
           value="${product.category}">

    <input id="img"
           value="${product.img}">

    <button
        onclick="capNhat('${id}')">

        Cập nhật

    </button>
    `;
}

// Cập nhật
function capNhat(id) {

    let product =
        new Product(
            id,
            document.getElementById("name").value,
            Number(document.getElementById("price").value),
            Number(document.getElementById("quantity").value),
            document.getElementById("category").value,
            document.getElementById("img").value
        );

    quanLy.capNhat(id, product);

    hienThiHome();
}

// Hiển thị
function hienThiHome(list) {

    if (list === undefined) {
        list =
            quanLy.layDanhSach();
    }

    let html = `
    
    <table>

        <tr>
            <th>Ảnh</th>
            <th>Tên</th>
            <th>Giá</th>
            <th>Số lượng</th>
            <th>Danh mục</th>
            <th>Hành động</th>
        </tr>
    `;

    for (
        let product
        of list
        ) {

        html += `
        
        <tr>

            <td>
                <img
                src="${product.img}">
            </td>

            <td>${product.name}</td>

            <td>${product.price}</td>

            <td>${product.quantity}</td>

            <td>${product.category}</td>

            <td>

                <button
                onclick="hienThiFormSua('${product.id}')">
                    Sửa
                </button>

                <button
                onclick="xoa('${product.id}')">
                    Xóa
                </button>

            </td>

        </tr>
        `;
    }

    html += "</table>";

    document.getElementById(
        "main"
    ).innerHTML = html;

    capNhatDashboard();
}

// Xóa
function xoa(id) {

    if (
        confirm(
            "Bạn muốn xóa?"
        )
    ) {

        quanLy.xoa(id);

        hienThiHome();
    }
}

// Tìm tên
function timKiem() {

    let keyword =
        document.getElementById(
            "keyword"
        ).value;

    let ketQua =
        quanLy.timTheoTen(
            keyword
        );

    hienThiHome(
        ketQua
    );
}

// Tìm giá
function timTheoGia() {

    let min =
        Number(
            document.getElementById(
                "minPrice"
            ).value
        );

    let max =
        Number(
            document.getElementById(
                "maxPrice"
            ).value
        );

    let ketQua =
        quanLy.timTheoGia(
            min,
            max
        );

    hienThiHome(
        ketQua
    );
}

// Sắp xếp
function sapXepTang() {

    quanLy.sapXepTang();

    hienThiHome();
}

function sapXepGiam() {

    quanLy.sapXepGiam();

    hienThiHome();
}

hienThiHome();