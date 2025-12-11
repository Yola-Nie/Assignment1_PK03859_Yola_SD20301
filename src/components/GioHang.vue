<template>
  <section class="container my-5">
    <h2>Giỏ Hàng</h2>
    <table class="table table-bordered mt-3">
      <thead>
        <tr>
          <th>Sản phẩm</th>
          <th>Giá</th>
          <th>Số lượng</th>
          <th>Thành tiền</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="d-flex align-items-center">
            <img src="https://via.placeholder.com/50" width="50" class="me-2" />
            AG-3
          </td>
          <td>$30,000</td>
          <td>2</td>
          <td>$60,000</td>
        </tr>
        <tr>
          <td class="d-flex align-items-center">
            <img src="https://via.placeholder.com/50" width="50" class="me-2" />
            M1 Garand
          </td>
          <td>$2,000</td>
          <td>1</td>
          <td>$2,000</td>
        </tr>
      </tbody>
    </table>
    <h4 class="text-end">Tổng: $62,000</h4>
    <div class="text-end">
        <router-link to="/thanhtoan" class="text-decoration-none">
            <button class="btn btn-success">Thanh Toán</button>
        </router-link>
    </div>
  </section>
</template>
