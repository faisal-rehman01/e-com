<template>
  <div>
    <h2>  Thanku </h2>

    <div v-for="item in order" :key="item.id">
      <p>{{ item.title }} - Qty: {{ item.qty }}</p>
    </div>

    <h3>Total: {{ total }}</h3>
  </div>
</template>

<script>
export default {
  data() {
    return {
      order: JSON.parse(localStorage.getItem("order")) || []
    };
  },

  computed: {
    total() {
      return this.order.reduce((sum, i) => sum + i.qty * i.price, 0);
    }
  }
};
</script>