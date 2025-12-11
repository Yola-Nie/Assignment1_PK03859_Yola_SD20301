<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { Modal } from "bootstrap";

const key = ref('');
const page=ref('user');
const products = ref([]);
const modalDetailEl = ref(null);
let modelDetailInstance = null;
const modalCreateEl=ref(null);
let modelCreateInstance=null;
const chucNang=ref('them');
const them=()=>{
  chucNang.value='them'
}
const sua=()=>{
  chucNang.value='sua'
}
const detail = ref({
  id: "",
  name: "",
  description: "",
  motachitiet:"",
  price: 0,
  soluong: 0,
  imageUrl: "",
});
const newProduct = ref({
  id: "",
  name: "",
  description: "",
  motachitiet:"",
  price: 0,
  soluong: 0,
  imageUrl: "",
});
const error=ref({
  id:'',
  name: '',
  price: '',
  soluong: '',
  imageUrl: '',
  description: '',
  motachitiet: ''
})
const validation = (product, errorObj) => {
  let check = true;
  errorObj.value = {
    id:'',
    name: '',
    price: '',
    soluong: '',
    imageUrl: '',
    description: '',
    motachitiet: ''
  };
  const oldId = product.value.id;

  const p = product.value;
  const isDuplicate = products.value.some(item => {
    if (chucNang.value === 'sua') {
      return item.id == p.id && item.id != oldId;
    } else {
      return item.id == p.id;
    }
  });
  if (!p.id) {
    errorObj.value.id = "ID không được để trống";
    check = false;
  } else if (isNaN(p.id) || Number(p.id) <= 0) {
    errorObj.value.id = "ID phải là số > 0";
    check = false;
  }
  if (isDuplicate) {
    errorObj.value.id = "ID đã tồn tại";
    check = false;
  }
  if (!p.name) {
    errorObj.value.name = "Tên sản phẩm không được để trống";
    check = false;
  } else if (p.name.length < 3) {
    errorObj.value.name = "Tên sản phẩm ít nhất 3 ký tự";
    check = false;
  }
  if (!p.description) {
    errorObj.value.description = "Mô tả không được để trống";
    check = false;
  }
  if (!p.motachitiet) {
    errorObj.value.motachitiet = "Mô tả chi tiết không được để trống";
    check = false;
  }
  if (p.price === "" || p.price === null) {
    errorObj.value.price = "Giá không được để trống";
    check = false;
  } else if (isNaN(p.price) || p.price <= 0) {
    errorObj.value.price = "Giá phải là số và lớn hơn 0";
    check = false;
  }
  if (p.soluong === "" || p.soluong === null) {
    errorObj.value.soluong = "Số lượng không được để trống";
    check = false;
  } else if (isNaN(p.soluong) || p.soluong < 0) {
    errorObj.value.soluong = "Số lượng phải là số >= 0";
    check = false;
  }
  if (!p.imageUrl) {
    errorObj.value.imageUrl = "Link ảnh không được để trống";
    check = false;
  }
  return check;
};
const admin=()=>{
  page.value="admin"
}
const user=()=>{
  page.value="user"
}
const loadData = async () => {
    const response = await axios.get("http://localhost:3000/products");
    products.value = response.data;
}
onMounted(() => {
  if (modalDetailEl.value) {
    modelDetailInstance = new Modal(modalDetailEl.value);
  }
  if (modalCreateEl.value) {
    modelCreateInstance = new Modal(modalCreateEl.value);
  }
  loadData();
})
const formatPriceUSD = (price) => {
  return price.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}
const detailProduct = async (id) => {
  modelDetailInstance?.show();
  const sp = products.value.find((x) => x.id == id);
  console.log(sp);
  detail.value={
    id: sp.id,
    name: sp.name,
    description: sp.description,
    motachitiet: sp.motachitiet,
    price: sp.price,
    soluong: sp.soluong,
    imageUrl: sp.imageUrl
  }
};
const handleOpen=()=>{
  modelCreateInstance?.show();
}
const addProduct = async () => {
  if(!validation(newProduct, error)) return;
  const response = await axios.post(
    "http://localhost:3000/products",
    newProduct.value
  );
  if (response) {
    alert("Thêm sản phẩm thành công!");
    newProduct.value = {
      id: "",
      name: "",
      description: "",
      motachitiet:"",
      price: 0,
      soluong: 0,
      imageUrl: "",
    };
  }
  loadData();
};
const editProduct=async()=>{
  if(!validation(detail, error)) return;
  const xacNhan=confirm("Bạn có thực sự muốn sửa sản phẩm?");
  if(xacNhan){
    try{
      await axios.put(`http://localhost:3000/products/${detail.value.id}`, detail.value);
      alert("Cập nhật thành công!");
      await loadData();
    }
    catch(error){
      console.log("Lỗi cập nhật:", error);
    }
  }
}
const remove = async (id) => {
  const isConfirm = confirm('Bạn có chắc muốn xóa sản phẩm có id là:' +id+ 'này không');
  if (isConfirm) {
    const response = await axios.delete(`http://localhost:3000/products/${id}`);
    console.log(response);
    if (response.status === 200) {
      alert("Xóa sản phẩm thành công")
      await loadData();
    }
  }
};
</script>

<template>
  <div v-if="page==='user'">
    <nav>
      <div style="background-color: black; color: white;">
        <div class="d-flex mx-auto my-auto" style="width: 78rem; height: 2.5rem;" >
          <p class="my-auto">Hotline:0908 77 00 95</p>
          <div class="d-flex ms-auto my-auto gap-5">
            <router-link :to="`/giohang`" class="text-decoration-none text-white">
              <a>Giỏ hàng</a>
            </router-link>
            <a type="button" @click="admin">Admin</a>
          </div>
        </div>
      </div>
      <div style="background-color: #d3d3d3;">
        <div class="d-flex mx-auto" style="width: 78rem; height: 5rem;">
          <div class="d-flex my-auto ms-auto" style="margin-right: 10rem;">
            <router-link :to="`/`" class="text-decoration-none text-dark">
              <a>Trang chủ</a>
            </router-link>
          </div>
        </div>
      </div>
      <div class="d-flex justify-content-center bg-black mx-auto" style="width: 78rem; height: 3.1rem; align-items: center;">
        <select class="form-select" style="width: 28rem; height:3rem; background-color: yellow;">
          <option selected disabled hidden>Danh mục</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
        </select>
        <div class="input-group" style="width: 50rem; margin-left: auto; height:3rem">
          <span class="input-group-text bg-dark text-white rounded-start">
            <i @click="timKiem" class="bi bi-search"></i>
          </span>
          <input v-model="key" type="text" class="form-control border border-white bg-dark text-white" placeholder="Tìm kiếm..." />
        </div>
      </div>
    </nav>
    <section class="mx-auto" style="width: 78rem">
      <router-view/>
    </section>
  </div>
  <div v-else-if="page==='admin'">
    <h1 class="ms-5">Chào mừng Admin</h1>
    <div class="m-3">
      <div class="d-flex">
        <button class="btn btn-primary mb-2" @click="() => { handleOpen(); them(); }">+Add</button>
        <router-link :to="`/`" class="ms-auto">
          <button @click="user" class="btn btn-primary mb-2">Quay lại user</button>
        </router-link>
      </div>
      <div class="row">
        <div v-for="item in products" :key="item.id" class="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div class="card h-100 text-center">
                <img :src="item.imageUrl" class="card-img-top" alt="product" style="height:200px; object-fit:cover;">
                <div class="card-body">
                    <h5 class="card-title">{{ item.name }}</h5>
                    <p class="card-text text-primary">{{ formatPriceUSD(item.price) }}</p>
                    <div class="d-flex gap-5 justify-content-center">
                      <button @click="() => { detailProduct(item.id); sua(); }"  class="btn btn-success">Detail</button>
                      <button @click="remove(item.id)" class="btn btn-danger ms-auto">Remove</button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  </div>

  <!-- detals -->
   <div class="modal" ref="modalDetailEl" tabindex="-1" role="dialog">
    <div class="modal-dialog" role="document">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Chi tiết sản phẩm</h5>
          <button type="button" class="close" data-dismiss="modal"aria-label="Close">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div class="modal-body">
          <div>
            <div class="mb-2">
              <label>Mã sản phẩm</label>
              <input v-model="detail.id" type="text" placeholder="ID" class="form-control"/>
              <small v-if="error.id" class="text-danger">{{ error.id }}</small>
            </div>
            <div class="mb-2">
              <label>Tên sản phẩm</label>
              <input v-model="detail.name" type="text" placeholder="name" class="form-control"/>
              <small v-if="error.name" class="text-danger">{{ error.name }}</small>
            </div>
            <div class="mb-2">
              <label>Mô tả</label>
              <textarea style="height: 5rem;" v-model="detail.description" type="text" placeholder="description" class="form-control"></textarea>
              <small v-if="error.description" class="text-danger">{{ error.description }}</small>
            </div>
            <div class="mb-2">
              <lable>Mô tả chi tiết</lable>
              <textarea style="height: 10rem;" v-model="detail.motachitiet" type="text" placeholder="description" class="form-control"></textarea>
              <small v-if="error.motachitiet" class="text-danger">{{ error.motachitiet }}</small>
            </div>
            <div class="mb-2">
              <label>Giá</label>
              <input v-model="detail.price" type="number" placeholder="price" class="form-control"/>
              <small v-if="error.price" class="text-danger">{{ error.price }}</small>
            </div>
            <div class="mb-2">
              <label>Số lượng kho</label>
              <input v-model="detail.soluong" type="number" placeholder="soluong" class="form-control"/>
              <small v-if="error.soluong" class="text-danger">{{ error.soluong }}</small>
            </div>
            <div class="mb-2">
              <label>Hình ảnh</label>
              <input v-model="detail.imageUrl" type="text" placeholder="img url" class="form-control"/>
              <small v-if="error.imageUrl" class="text-danger">{{ error.imageUrl }}</small>
            </div>
            <button @click="editProduct" class="btn btn-success mt-2">
              Sửa
            </button>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-primary">Save changes</button>
          <button type="button" class="btn btn-secondary" data-dismiss="modal">
            Close
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- them -->
   <div class="modal" ref="modalCreateEl" tabindex="-1" role="dialog">
    <div class="modal-dialog" role="document">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Thêm sản phẩm</h5>
          <button type="button" class="close" data-dismiss="modal"aria-label="Close">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div class="modal-body">
          <div>
            <div class="mb-2">
              <label>Mã sản phẩm</label>
              <input v-model="newProduct.id" type="text" placeholder="ID" class="form-control"/>
              <small v-if="error.id" class="text-danger">{{ error.id }}</small>
            </div>
            <div class="mb-2">
              <label>Tên sản phẩm</label>
              <input v-model="newProduct.name" type="text" placeholder="name" class="form-control"/>
              <small v-if="error.name" class="text-danger">{{ error.name }}</small>
            </div>
            <div class="mb-2">
              <label>Mô tả</label>
              <textarea style="height: 5rem;" v-model="newProduct.description" type="text" placeholder="description" class="form-control"></textarea>
              <small v-if="error.description" class="text-danger">{{ error.description }}</small>
            </div>
            <div class="mb-2">
              <lable>Mô tả chi tiết</lable>
              <textarea style="height: 10rem;" v-model="newProduct.motachitiet" type="text" placeholder="description" class="form-control"></textarea>
              <small v-if="error.motachitiet" class="text-danger">{{ error.motachitiet }}</small>
            </div>
            <div class="mb-2">
              <label>Giá</label>
              <input v-model="newProduct.price" type="number" placeholder="price" class="form-control"/>
              <small v-if="error.price" class="text-danger">{{ error.price }}</small>
            </div>
            <div class="mb-2">
              <label>Số lượng kho</label>
              <input v-model="newProduct.soluong" type="number" placeholder="soluong" class="form-control"/>
              <small v-if="error.soluong" class="text-danger">{{ error.soluong }}</small>
            </div>
            <div class="mb-2">
              <label>Hình ảnh</label>
              <input v-model="newProduct.imageUrl" type="text" placeholder="img url" class="form-control"/>
              <small v-if="error.imageUrl" class="text-danger">{{ error.imageUrl }}</small>
            </div>
            <button @click="addProduct" class="btn btn-success mt-2">
              Thêm
            </button>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-primary">Save changes</button>
          <button type="button" class="btn btn-secondary" data-dismiss="modal">
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
