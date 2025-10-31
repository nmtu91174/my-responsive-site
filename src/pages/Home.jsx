// src/pages/Home.jsx
export default function Home() {
    return (
        <div className="container py-5">  {/* Padding responsive */}
            {/* Banner */}
            <div className="row mb-4">
                <div className="col-12">
                    <div className="bg-primary text-white p-5 text-center rounded">  {/* Banner full width */}
                        <h1>Welcome to Our Site</h1>
                        <p>Responsive design with React & Bootstrap!</p>
                    </div>
                </div>
            </div>
            {/* Cards sản phẩm */}
            <div className="row">  {/* Grid responsive */}
                <div className="col-md-4 mb-3">  {/* 3 cột trên md, stack mobile */}
                    <div className="card h-100">  {/* Card full height */}
                        <img src="https://via.placeholder.com/300x200" className="card-img-top" alt="Product 1" />
                        <div className="card-body">
                            <h5 className="card-title">Sản phẩm 1</h5>
                            <p className="card-text">Mô tả ngắn gọn.</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card h-100">
                        <img src="https://via.placeholder.com/300x200" className="card-img-top" alt="Product 2" />
                        <div className="card-body">
                            <h5 className="card-title">Sản phẩm 2</h5>
                            <p className="card-text">Mô tả ngắn gọn.</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card h-100">
                        <img src="https://via.placeholder.com/300x200" className="card-img-top" alt="Product 3" />
                        <div className="card-body">
                            <h5 className="card-title">Sản phẩm 3</h5>
                            <p className="card-text">Mô tả ngắn gọn.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
