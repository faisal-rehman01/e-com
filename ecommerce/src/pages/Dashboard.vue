<template>
  <div>



    <h2>Dashboard</h2>
    <h2>Products</h2>

    <input v-model="search" placeholder="Search product..." />
    <button @click="$router.push('/cart')">
      Show Cart ({{ cartCount }})

      
    </button>

    <div v-for="p in filteredProducts" :key="p.id">
      <ProductCard
        :product="p"
        @add="addToCart"
      />
    </div>
  </div>
</template>

<script>
import { fetchProducts } from "../api/productApi";
import ProductCard from "../components/ProductCard.vue";

export default {
  components: { ProductCard },

  data() {
    return {
      products: [],
      search: "",
      cart: JSON.parse(localStorage.getItem("cart")) || []
    };
  },

  computed: {
    filteredProducts() {
      return this.products.filter(p =>
        p.title.toLowerCase().includes(this.search.toLowerCase())
      );
    },

    cartCount() {
      return this.cart.reduce((sum, i) => sum + i.qty, 0);
    }
  },

  watch: {
    cart: {
      deep: true,
      handler(val) {
        localStorage.setItem("cart", JSON.stringify(val));
      }
    }
  },

  async created() {
    this.products = await fetchProducts();
  },

  methods: {
    addToCart(product) {
      const item = this.cart.find(i => i.id === product.id);
      if (item) {
        if (item.qty < product.availableQty) {
          item.qty++;
          product.availableQty--;
        }
      } else {
        this.cart.push({ ...product, qty: 1 });
        product.availableQty--;
      }
    }
  }
};
</script>