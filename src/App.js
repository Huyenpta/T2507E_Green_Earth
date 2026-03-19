import React from "react";
import Header from "./components/Header";
import "./App.css";

function App() {
  return (
    <div className="App_container">
      <Header />
      <section className="hero-section d-flex align-items-center text-white">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Chung tay vì một hành tinh xanh</h1>
          <p className="lead mt-3">
            Grean Earth lan tỏa thông điệp bảo vệ môi trường, sống xanh và phát
            triển bền vững.
          </p>
          <button className="btn btn-light btn-lg mt-3 px-4">
            Khám phá ngay
          </button>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Về Grean Earth</h2>
            <p className="text-muted">
              Chúng tôi hướng tới cộng đồng sống thân thiện với môi trường thông
              qua giáo dục, hành động và kết nối.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center p-4">
                  <h4 className="card-title mb-3">Bảo vệ thiên nhiên</h4>
                  <p className="card-text text-muted">
                    Nâng cao ý thức về việc giữ gìn cây xanh, nguồn nước và đa
                    dạng sinh học quanh chúng ta.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center p-4">
                  <h4 className="card-title mb-3">Lối sống xanh</h4>
                  <p className="card-text text-muted">
                    Khuyến khích tái chế, tiết kiệm năng lượng và giảm thiểu rác
                    thải nhựa trong cuộc sống hằng ngày.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center p-4">
                  <h4 className="card-title mb-3">Cộng đồng bền vững</h4>
                  <p className="card-text text-muted">
                    Kết nối những cá nhân và tổ chức cùng chung mục tiêu tạo ra
                    tương lai xanh hơn cho thế hệ sau.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <img
                src="/images/anh-phong-canh-dep-24.jpg"
                alt="Green Earth"
                className="img-fluid rounded shadow"
              />
            </div>
            <div className="col-md-6">
              <h2 className="fw-bold mb-3">Hành động nhỏ, thay đổi lớn</h2>
              <p className="text-muted">
                Mỗi hành động nhỏ như trồng một cái cây, sử dụng túi tái sử dụng
                hay tiết kiệm điện nước đều góp phần tạo nên sự thay đổi tích
                cực cho môi trường.
              </p>
              <p className="text-muted">
                Grean Earth mong muốn truyền cảm hứng để mọi người cùng nhau xây
                dựng một lối sống tích cực, xanh và bền vững hơn.
              </p>
              <button className="btn btn-success px-4">Tìm hiểu thêm</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-dark text-white text-center py-4">
        <div className="container">
          <p className="mb-1 fw-bold">Grean Earth</p>
          <p className="mb-0">
            © 2026 Grean Earth. Chung tay vì môi trường xanh.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;