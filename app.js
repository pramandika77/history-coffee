document.addEventListener('alpine:init', () => {
    Alpine.data('products', () => ({
        items: [
        { id : 1, name: 'Robusta Argopuro', img: '1.jpg', price: 33000},
        { id : 2, name: 'Little Nap Coffee Beans', img: '2.jpg', price: 44000 },
        { id : 3, name: 'Biji Kopi Papua', img: '3.jpg', price: 45000 },
        { id : 4, name: 'Battlecreek Coffee Roaster', img: '4.jpg', price: 37000 },
        { id : 5, name: 'Kopi Jambi Kerinci', img: '5.jpg', price : 32000},
        { id : 6, name: 'Oak & Bond Coffee Columbia', img: '6.jpg', price: 32000 },
        { id : 7, name: 'Raees Coffee Blend', img: '7.jpg', price: 35000 },
        ],
    }));
    // Modal
    Alpine.store('modal', {
        isOpen: false,
        item: null,
        open(item) {
            this.isOpen = true;
            this.item = item;
        },
        close() {
            this.isOpen = false;
            this.item = null;
        }
    });

    Alpine.store('cart', {
        items: [], 
        total: 0,
        quantity: 0,
        add(newItem) {
            const cartItem = this.items.find((item) => item.id === newItem.id);
            if(!cartItem) {
                this.items.push({...newItem, quantity: 1, total: newItem.price });
                this.quantity++;
                this.total += newItem.price;
            } else {
                this.items = this.items.map((item) => {
                    if (item.id !== newItem.id) {
                        return item;
                    } else {
                        item.quantity++;
                        item.total = item.price * item.quantity;
                        this.quantity++;
                        this.total += item.price;
                        return item;
                    }
                })
            }
        },
        remove(id) {
            const cartItem = this.items.find((item) => item.id === id);
            if(cartItem.quantity > 1) {
                this.items.map((item) => {
                    if(item.id !== id) {
                        return item;
                    } else {
                        item.quantity--;
                        item.total = item.price * item.quantity;
                        this.quantity--;
                        this.total -= item.price;
                        return item;
                    }
                })
            } else if (cartItem.quantity === 1) {
                this.items = this.items.filter((item) => item.id !== id);
                this.quantity--;
                this.total -= cartItem.price;
            }
        },
        checkoutMessage() {
        let message = "Halo, saya ingin memesan:\n\n";
        this.items.forEach(item => {
            message += `${item.name} - ${item.quantity} x ${window.rupiah(item.price)} = ${window.rupiah(item.total)}\n`;
        });
        message += `\nTotal: ${rupiah(this.total)}`;
        return message;
        }
    });
});


// Konfersi Rupiah
const rupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};
window.rupiah = rupiah;