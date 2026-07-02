// Đối tượng sản phẩm
class Product{
    id;
    name;
    price;
    quantity;
    img;
    category;
    constructor(
        id,
        name,
        price,
        quantity,
        img,
        category,
    ) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.quantity = quantity;
        this.img = img;
        this.category = category;
    }
}
