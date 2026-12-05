const categories = [

    {
        id: "women",
        name: "Women",
        image: "https://i.pinimg.com/736x/a3/07/de/a307ded3a1cda5062e739b955c2863f1.jpg"
    },

    {
        id: "men",
        name: "Men",
        image: "https://i.pinimg.com/736x/aa/32/ac/aa32acffcdb3d52fcad27c273f2732dc.jpg"
    },

    {
        id: "accessories",
        name: "Accessories",
        image: "https://i.pinimg.com/1200x/5a/7f/24/5a7f2420ee0c1fe5aa4036eaf0a082c9.jpg"
    },

    {
        id: "home",
        name: "Home & Living",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=85"
    }

];


const products = [

    {
        id: 1,

        name: "Linen Relaxed Shirt",

        category: "women",

        price: 49,

        originalPrice: 65,

        rating: 4.8,

        reviews: 126,

        badge: "NEW",

        stock: 14,

        image:
            "https://i.pinimg.com/736x/bc/64/51/bc64519c0867f23a1bdf8ed0d7d8bc02.jpg",

        description:
            "A softly structured linen shirt designed for effortless everyday dressing."

    },


    {
        id: 2,

        name: "Sculpted Shoulder Bag",

        category: "accessories",

        price: 72,

        originalPrice: 96,

        rating: 4.9,

        reviews: 88,

        badge: "BESTSELLER",

        stock: 8,

        image:
            "https://i.pinimg.com/736x/0d/15/f6/0d15f67a8ad753725a9447674f40dde4.jpg",

        description:
            "A compact statement bag with a softly sculpted silhouette."

    },


    {
        id: 3,

        name: "Soft Knit Cardigan",

        category: "women",

        price: 58,

        originalPrice: 78,

        rating: 4.7,

        reviews: 94,

        badge: "NEW",

        stock: 20,

        image:
            "https://i.pinimg.com/736x/2a/52/46/2a524644451b269e9b8bc81b546a0e27.jpg",

        description:
            "A lightweight knit layer with an easy relaxed fit."

    },


    {
        id: 4,

        name: "Minimal Tailored Trouser",

        category: "women",

        price: 64,

        originalPrice: 84,

        rating: 4.8,

        reviews: 71,

        badge: "SALE",

        stock: 11,

        image:
            "https://i.pinimg.com/736x/17/59/f4/1759f448d64147c4ede6697af113d068.jpg",
        description:
            "Clean tailoring and a relaxed leg make this trouser a wardrobe staple."

    },


    {
        id: 5,

        name: "Everyday Cotton Tee",

        category: "men",

        price: 29,

        originalPrice: 38,

        rating: 4.6,

        reviews: 143,

        badge: "BESTSELLER",

        stock: 31,

        image:
            "https://i.pinimg.com/1200x/31/bb/fa/31bbfa40001520e47486a6dc38645d55.jpg",

        description:
            "A premium cotton tee with a clean neckline and comfortable shape."

    },


    {
        id: 6,

        name: "Textured Overshirt",

        category: "men",

        price: 68,

        originalPrice: 88,

        rating: 4.7,

        reviews: 62,

        badge: "NEW",

        stock: 12,

        image:
            "https://i.pinimg.com/736x/98/74/10/987410ed0170937351a00ca80fff7917.jpg",

        description:
            "An understated overshirt for transitional days and layered looks."

    },


    {
        id: 7,

        name: "Leather Loafer",

        category: "men",

        price: 86,

        originalPrice: 110, 

        rating: 4.9,

        reviews: 58,

        badge: "SALE",

        stock: 7,

        image:
            "https://i.pinimg.com/736x/44/0c/39/440c39008aa03e69b516f935d6802ff5.jpg",

        description:
            "Polished leather loafers with a timeless low-profile silhouette."

    },


    {
        id: 8,

        name: "Canvas Weekend Tote",

        category: "accessories",

        price: 42,

        originalPrice: 56,

        rating: 4.7,

        reviews: 103,

        badge: "NEW",

        stock: 18,

        image:
            "https://i.pinimg.com/736x/ff/ac/8c/ffac8cef247304844a3f4fe639e63ed7.jpg",

        description:
            "A roomy everyday tote built for weekends, work and everything between."

    },


    {
        id: 9,

        name: "Gold Drop Earrings",

        category: "accessories",

        price: 34,

        originalPrice: 44,

        rating: 4.8,

        reviews: 77,

        badge: "SALE",

        stock: 24,

        image:
            "https://i.pinimg.com/1200x/e1/ad/ca/e1adcaeaaf685bc845db7fc6aa4efce4.jpg",

        description:
            "Light-catching drop earrings with a refined sculptural finish."

    },


    {
        id: 10,

        name: "Ribbed Lounge Set",

        category: "women",

        price: 76,

        originalPrice: 98,

        rating: 4.8,

        reviews: 49,

        badge: "NEW",

        stock: 10,

        image:
            "https://i.pinimg.com/736x/23/73/64/237364c6567eecf7e94014d54fe9a812.jpg",

        description:
            "A soft matching set designed for slow mornings and relaxed evenings."

    },


    {
        id: 11,

        name: "Ceramic Table Vase",

        category: "home",

        price: 36,

        originalPrice: 48,

        rating: 4.9,

        reviews: 83,

        badge: "BESTSELLER",

        stock: 15,

        image:
            "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=700&q=85",

        description:
            "A tactile ceramic vase that brings quiet character to any room."

    },


    {
        id: 12,

        name: "Linen Cushion Cover",

        category: "home",

        price: 24,

        originalPrice: 32,

        rating: 4.6,

        reviews: 65,

        badge: "SALE",

        stock: 28,

        image:
            "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=85",

        description:
            "Textured linen cushion cover in a warm neutral palette."

    },


    {
        id: 13,

        name: "Scented Soy Candle",

        category: "home",

        price: 28,

        originalPrice: 36,

        rating: 4.9,

        reviews: 118,

        badge: "NEW",

        stock: 35,

        image:
            "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85",

        description:
            "A softly scented soy candle made for a calm welcoming home."

    },


    {
        id: 14,

        name: "Woven Accent Chair",

        category: "home",

        price: 145,

        originalPrice: 185,

        rating: 4.7,

        reviews: 34,

        badge: "SALE",

        stock: 5,

        image:
            "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=700&q=85",

        description:
            "A natural woven accent chair with a warm relaxed silhouette."

    },



    {
        id: 15,

        name: "Silk Blend Scarf",

        category: "accessories",

        price: 39,

        originalPrice: 52,

        rating: 4.8,

        reviews: 54,

        badge: "NEW",

        stock: 19,

        image:
            "https://i.pinimg.com/1200x/02/cb/a6/02cba6185f27e49471f192efd99df2ed.jpg",

        description:
            "A lightweight silk-blend scarf with a subtle elegant drape."

    },


    {
        id: 16,

        name: "Relaxed Cotton Dress",

        category: "women",

        price: 71,

        originalPrice: 92,

        rating: 4.7,

        reviews: 91,

        badge: "BESTSELLER",

        stock: 13,

        image:
            "https://i.pinimg.com/736x/c4/21/08/c42108226300ab2c8c4332429683e0c4.jpg",

        description:
            "An easy cotton dress with a flattering relaxed silhouette."

    },


    {
        id: 17,

        name: "Merino Crewneck",

        category: "men",

        price: 69,

        originalPrice: 89,

        rating: 4.8,

        reviews: 46,

        badge: "NEW",

        stock: 17,

        image:
            "https://i.pinimg.com/1200x/c5/06/d0/c506d0669bcee47f7d494e88817a0250.jpg",

        description:
            "Fine merino wool knitwear with a timeless crew neckline."

    },


    {
        id: 18,

        name: "Structured Sunglasses",

        category: "accessories",

        price: 45,

        originalPrice: 60,

        rating: 4.6,

        reviews: 38,

        badge: "SALE",

        stock: 22,

        image:
            "https://i.pinimg.com/1200x/7e/c8/1a/7ec81adfb22f3f3921e40475aeeb03a4.jpg",

        description:
            "Clean structured frames with a softly vintage character."

    },


    {
        id: 19,

        name: "Handwoven Basket",

        category: "home",

        price: 52,

        originalPrice: 68,

        rating: 4.8,

        reviews: 42,

        badge: "NEW",

        stock: 9,

        image:
            "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=700&q=85",

        description:
            "A handwoven basket for thoughtful storage and natural texture."

    },


    {
        id: 20,

        name: "Pleated Mini Skirt",

        category: "women",

        price: 61,

        originalPrice: 79,

        rating: 4.8,

        reviews: 67,

        badge: "SALE",

        stock: 16,

        image:
            "https://i.pinimg.com/736x/64/4d/03/644d0389873f59083ff4bcabf880799d.jpg",

        description:
            "An elegant pleated mini with movement and an easy everyday waist."

    }

];