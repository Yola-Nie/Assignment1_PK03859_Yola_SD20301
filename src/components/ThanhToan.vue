<template>
  <section class="container my-5">
    <h2 class="mb-4 text-center">Thanh Toán</h2>

    <div class="row g-4">
      <div class="col-md-6">
        <div class="card p-3 shadow-sm">
          <h4 class="card-title mb-3">Thông Tin Giao Hàng</h4>
          <div class="mb-3">
            <label class="form-label">Họ tên</label>
            <input type="text" class="form-control" placeholder="Nguyễn Văn A" disabled>
          </div>
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" placeholder="email@example.com" disabled>
          </div>
          <div class="mb-3">
            <label class="form-label">Số điện thoại</label>
            <input type="tel" class="form-control" placeholder="0909123456" disabled>
          </div>
          <div class="mb-3">
            <label class="form-label">Địa chỉ</label>
            <input type="text" class="form-control" placeholder="123 Đường ABC, Quận X, TP" disabled>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card p-3 shadow-sm mb-4">
          <h4 class="card-title mb-3">Phương Thức Thanh Toán</h4>
          <div class="form-check mb-2">
            <input class="form-check-input" type="radio" checked disabled>
            <label class="form-check-label">Thanh toán khi nhận hàng (COD)</label>
          </div>
          <div class="form-check mb-2">
            <input class="form-check-input" type="radio" disabled>
            <label class="form-check-label">Chuyển khoản ngân hàng</label>
          </div>
          <div class="form-check mb-2">
            <input class="form-check-input" type="radio" disabled>
            <label class="form-check-label">Thanh toán Momo/ZaloPay</label>
          </div>
        </div>

        <div class="card p-3 shadow-sm">
          <h4 class="card-title mb-3">Thông Tin Đơn Hàng</h4>
          <ul class="list-group mb-3">
            <li class="list-group-item d-flex justify-content-between">
              <span>Súng AK-47 x 1</span>
              <span>$120</span>
            </li>
            <li class="list-group-item d-flex justify-content-between">
              <span>Súng M4 x 2</span>
              <span>$300</span>
            </li>
            <li class="list-group-item d-flex justify-content-between fw-bold">
              <span>Tổng tiền</span>
              <span>$420</span>
            </li>
          </ul>
          <router-link :to="`/donhang`">
            <button class="btn btn-success w-100">Thanh Toán</button>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.card {
  border-radius: 10px;
}
</style>
