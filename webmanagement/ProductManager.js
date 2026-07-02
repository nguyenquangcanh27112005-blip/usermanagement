class ProductManager {

    listProduct;

    constructor() {
        this.listProduct =
            this.layRaTuLocalStorage();
    }

    // CREATE
    themSanPham(product) {
        this.listProduct.push(product);
        this.luuLocalStorage();
    }

    // READ
    layDanhSach() {
        return this.listProduct;
    }

    // Tìm vị trí
    layViTri(id) {

        for (
            let i = 0;
            i < this.listProduct.length;
            i++
        ) {

            if (
                this.listProduct[i].id == id
            ) {
                return i;
            }
        }

        return -1;
    }

    // Lấy thông tin
    layThongTin(id) {
        return this.listProduct[
            this.layViTri(id)
            ];
    }

    // DELETE
    xoa(id) {

        let index =
            this.layViTri(id);

        this.listProduct.splice(
            index,
            1
        );

        this.luuLocalStorage();
    }

    // UPDATE
    capNhat(id, product) {

        let index =
            this.layViTri(id);

        this.listProduct[index] =
            product;

        this.luuLocalStorage();
    }

    // SEARCH
    timTheoTen(keyword) {

        let ketQua = [];

        for (
            let product
            of this.listProduct
            ) {

            if (
                product.name
                    .toLowerCase()
                    .includes(
                        keyword.toLowerCase()
                    )
            ) {
                ketQua.push(product);
            }
        }

        return ketQua;
    }

    // Tìm theo giá
    timTheoGia(min, max) {

        let ketQua = [];

        for (
            let product
            of this.listProduct
            ) {

            if (
                product.price >= min &&
                product.price <= max
            ) {
                ketQua.push(product);
            }
        }

        return ketQua;
    }

    // Sắp xếp tăng
    sapXepTang() {

        this.listProduct.sort(
            (a, b) =>
                a.price - b.price
        );
    }

    // Sắp xếp giảm
    sapXepGiam() {

        this.listProduct.sort(
            (a, b) =>
                b.price - a.price
        );
    }

    // Tổng số lượng
    tongSoLuong() {

        let tong = 0;

        for (
            let product
            of this.listProduct
            ) {
            tong += product.quantity;
        }

        return tong;
    }

    // Tổng tiền kho
    tongTien() {

        let tong = 0;

        for (
            let product
            of this.listProduct
            ) {

            tong +=
                product.price *
                product.quantity;
        }

        return tong;
    }

    // Lưu localStorage
    luuLocalStorage() {

        localStorage.setItem(
            "listProduct",
            JSON.stringify(
                this.listProduct
            )
        );
    }

    // Đọc localStorage
    layRaTuLocalStorage() {

        let data =
            localStorage.getItem(
                "listProduct"
            );

        if (data) {
            return JSON.parse(data);
        }

        return [];
    }
}