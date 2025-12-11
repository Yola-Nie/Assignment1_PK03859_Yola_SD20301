<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';

const route = useRoute();
const product = ref(null);

const loadDetail = async () => {
  const id = route.params.id;
  const response = await axios.get(`http://localhost:3000/products?id=${id}`);
  product.value = response.data[0];
};

onMounted(loadDetail);

const formatPriceUSD = (price) => {
  return price.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}
</script>

<template>
  <section class="container my-5" v-if="product">
    <div class="row">
      <div class="col-md-6">
        <img :src="product.imageUrl" class="img-fluid" 
             style="object-fit:cover; height:400px;">
      </div>

      <div class="col-md-6">
        <h2>{{ product.name }}</h2>
        <h5>{{ product.description }}</h5>
        <p>{{ product.motachitiet }}</p>
        <h4 class="text-primary">{{ formatPriceUSD(product.price) }}</h4>

        <button class="btn btn-warning mt-3">Thêm vào giỏ hàng</button>
      </div>
    </div>
  </section>
</template>
