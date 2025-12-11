<template>
  <section class="container my-5 d-flex justify-content-center">
    <div style="width: 800px;">
      <h2 class="mb-4 text-center">Đơn Hàng</h2>

      <div class="row g-3 mb-3">
        <div class="col-md-6">
          <div class="card p-3 shadow-sm h-100">
            <h5>Thông Tin Giao Hàng</h5>
            <p><strong>Họ tên:</strong> Nguyen Van A</p>
            <p><strong>Email:</strong> a@example.com</p>
            <p><strong>Điện thoại:</strong> 0909123456</p>
            <p><strong>Địa chỉ:</strong> 123 Đường ABC, Quận X, TP HCM</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="card p-3 shadow-sm h-100">
            <h5>Chi Tiết Đơn Hàng</h5>
            <table class="table table-sm table-bordered mb-0">
              <thead>
                <tr>
                  <th>Sản phẩm</th>
                  <th>Số lượng</th>
                  <th>Giá</th>
                  <th>Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Súng AK-47</td>
                  <td>1</td>
                  <td>$12,000</td>
                  <td>$12,000</td>
                </tr>
                <tr>
                  <td>Súng M4</td>
                  <td>2</td>
                  <td>$10,000</td>
                  <td>$20,000</td>
                </tr>
                <tr class="fw-bold">
                  <td colspan="3">Tổng tiền</td>
                  <td>$32,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card p-3 shadow-sm">
        <h5>Thanh Toán</h5>
        <p><strong>Trạng thái:</strong> Đã thanh toán</p>
      </div>

    </div>
  </section>
</template>

<style scoped>
.card {
  border-radius: 10px;
}
</style>
