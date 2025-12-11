<script setup>
import { ref, onMounted, computed,watch } from 'vue';
import axios from 'axios';
import { useRoute } from 'vue-router';
const products = ref([]);
const currentPage = ref(1);
const perPage = 4;
const allProducts = ref([]);
const route = useRoute();

const loadDaTa = async () => {
  try {
    const response = await axios.get("http://localhost:3000/products");
    products.value = response.data;
    allProducts.value = response.data;
    filterProducts(route.query.key || '');
  } catch (error) {
    console.log("Lỗi: ", error)
  }
}

onMounted(() => {
  loadDaTa();
})

const totalPages = computed(() => Math.ceil(products.value.length / perPage))
const phanTrang = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return products.value.slice(start, start + perPage)
})

const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--
}
const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++
}
const goToPage = (page) => {
  currentPage.value = page
}

const formatPriceUSD = (price) => {
  return price.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

const filterProducts = (key) => {
  if (!key) {
    products.value = allProducts.value;
  } else {
    products.value = allProducts.value.filter(p =>
      p.name.toLowerCase().includes(key.toLowerCase())
    );
  }
};

watch(() => route.query.key, (newKey) => {
  filterProducts(newKey);
});
</script>
<template>
  <Menu/>
  <div>

    <!-- ===================== CAROUSEL ===================== -->
    <section>
      <div id="myCarousel" class="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
        <div class="carousel-inner">

          <div class="carousel-item active">
            <img class="d-block w-100 carousel-img" src="../img/sung1.jpg" />
          </div>

          <div class="carousel-item">
            <img class="d-block w-100 carousel-img" src="../img/sung2.jpg" />
          </div>

          <div class="carousel-item">
            <img class="d-block w-100 carousel-img" src="../img/sung3.jpg" />
          </div>

        </div>

        <button class="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon"></span>
        </button>

        <button class="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
          <span class="carousel-control-next-icon"></span>
        </button>
      </div>
    </section>


    <!-- ===================== TITLE ===================== -->
    <section class="text-center py-5">
      <h2 class="section-title">CHÀO MỪNG QUÝ KHÁCH GHÉ THĂM</h2>

      <div class="pt-4">
        <img class="intro-img" src="https://cdn.pixabay.com/photo/2018/05/21/06/14/weapons-3417507_1280.jpg"/>
      </div>

      <h2 class="section-title mt-5">SẢN PHẨM</h2>
    </section>


    <!-- ===================== PRODUCT LIST ===================== -->
    <section class="container my-5">

      <div class="row g-4">
        <div 
          v-for="item in phanTrang" 
          :key="item.id" 
          class="col-lg-3 col-md-4 col-sm-6">

          <router-link :to="`/sanpham/${item.id}`" class="text-decoration-none text-dark">
            <div class="card product-card shadow-sm">
              
              <img :src="item.imageUrl" class="card-img-top product-image">

              <div class="card-body text-center">
                <h5 class="card-title fw-bold">{{ item.name }}</h5>
                <p class="card-text text-primary fs-5 fw-semibold">
                  {{ formatPriceUSD(item.price) }}
                </p>
              </div>

            </div>
          </router-link>

        </div>
      </div>


      <!-- ===================== PAGINATION ===================== -->
      <nav v-if="totalPages > 1" class="mt-4">
        <ul class="pagination justify-content-center">

          <li class="page-item" :class="{ disabled: currentPage === 1 }">
            <button class="page-link" @click="prevPage">Trước</button>
          </li>

          <li 
            v-for="page in totalPages" 
            :key="page" 
            class="page-item"
            :class="{ active: currentPage === page }">

            <button class="page-link" @click="goToPage(page)">
              {{ page }}
            </button>
          </li>

          <li class="page-item" :class="{ disabled: currentPage === totalPages }">
            <button class="page-link" @click="nextPage">Sau</button>
          </li>

        </ul>
      </nav>

    </section>

  </div>
</template>
<style scoped>
.img{
    width: 100%;
    height: 400px;
    object-fit: cover;
    object-position: center;
}
.imgi{
    width: 100%;
    height: 300px;
    object-fit: cover;
    object-position: center;
}
.custom-underline::after {
  content: "";
  display: block;
  width: 60px;                  
  height: 4px;                  
  background: yellow;            
  margin: 0 auto;               
  margin-top: 5px;              
}
.custom-underlinei::after {
  content: "";
  display: block;
  width: 60px;                  
  height: 4px;                  
  background: red;            
  margin: 0 auto;               
  margin-top: 5px;              
}
  .carousel-img {
  height: 65vh;
  object-fit: cover;
}

.section-title {
  font-size: 2rem;
  font-weight: 700;
  border-bottom: 3px solid #007bff;
  display: inline-block;
  padding-bottom: 5px;
}

.intro-img {
  width: 100%;
  max-height: 350px;
  object-fit: cover;
  border-radius: 10px;
}

.product-card {
  border-radius: 12px;
  transition: 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 20px rgba(0,0,0,0.15);
}

.product-image {
  height: 200px;
  width: 100%;
  object-fit: cover;
  border-radius: 12px 12px 0 0;
}
</style>