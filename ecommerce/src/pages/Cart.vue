<template>
  <div>


    <h2>Cart</h2>

    <p v-if="isCartEmpty">No items in cart. Plz add items.</p>

    <div v-for="item in cart" :key="item.id">
      <p>{{ item.title }}</p>

      <button @click="dec(item)">-</button>
      {{ item.qty }}
      <button @click="inc(item)">+</button>
    </div>

    <h3 v-if="!isCartEmpty">Total: {{ total }}</h3>

    <button v-if="!isCartEmpty" @click="checkout">
      Checkout
    </button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      cart: JSON.parse(localStorage.getItem("cart")) || []
    };
  },

  computed: {
    isCartEmpty() {
      return this.cart.length === 0;
    },

    total() {
      return this.cart.reduce((sum, i) => sum + i.qty * i.price, 0);
    }
  },

  methods: {
    inc(item) {
      item.qty++;
    },

    dec(item) {
      item.qty--;

      if (item.qty === 0) {
        this.cart = this.cart.filter(i => i.id !== item.id);
      }
    },

    checkout() {
      localStorage.setItem("order", JSON.stringify(this.cart));
      localStorage.removeItem("cart");
      this.$router.push("/thankyou");
    }
  },

  watch: {
    cart: {
      deep: true,
      handler(val) {
        localStorage.setItem("cart", JSON.stringify(val));
      }
    }
  }
};
</script>