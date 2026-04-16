<template>
  <div style="border:1px solid #ccc; margin:10px; padding:10px;">
    <img :src="product.image" width="100" />

    <h3>{{ product.title }}</h3>
    <p>Price: ${{ product.price }}</p>
    <p>Available: {{ product.availableQty }}</p>

    <button
      @click="$emit('add', product)"
      :disabled="product.availableQty === 0"
    >
      Add to Cart
    </button>
  </div>
</template>

<script>
export default {
  props: ["product"]
};
</script>