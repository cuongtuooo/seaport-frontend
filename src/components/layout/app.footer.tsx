import { useState } from "react";
import { Button, Col, Form, Input, Row, message } from "antd";
import { createOrderAPIs } from "@/services/api"; // đã định nghĩa như bạn đưa
import "./app.footer.scss";

interface ConsultFormValues {
    name: string;
    phone: string;
    company: string;
    inbox: string;
}

const Footer = () => {
    const [form] = Form.useForm<ConsultFormValues>();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values: ConsultFormValues) => {
        try {
            setLoading(true);
            // Gọi API với 4 tham số riêng biệt
            await createOrderAPIs(values.name, values.phone, values.company, values.inbox);
            message.success("Đã gửi đăng ký tư vấn. Chúng tôi sẽ liên hệ sớm!");
            form.resetFields();
        } catch (e) {
            console.error(e);
            message.error("Gửi thông tin thất bại. Vui lòng thử lại!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <footer className="site-footer">
            <div className="footer-container">
                <Row gutter={[32, 24]} align="top">
                    {/* Cột 1: Logo + địa chỉ */}
                    <Col xs={24} md={12} lg={6} className="col-left">
                        <div className="brand">
                            <img src="/logo-eyesea-white.png" alt="Eyesea" />
                        </div>
                        <div className="info-row">
                            <div className="label">ĐỊA CHỈ</div>
                            <div className="value">
                                Số 41 ngách 180A/3, đường Nguyễn Lương Bằng, Phường Quang Trung, Quận Đống Đa, Hà Nội
                            </div>
                        </div>
                        <div className="info-row">
                            <div className="label">VPGD</div>
                            <div className="value">
                                Tòa A2 – số 8 Phạm Hùng, Mễ Trì, Nam Từ Liêm
                            </div>
                        </div>
                        <div className="info-row">
                            <div className="label">Hotline</div>
                            <div className="value">0248.588.5986</div>
                        </div>
                        <div className="info-row">
                            <div className="label">Email</div>
                            <div className="value">eyesea@eyeseavn.com</div>
                        </div>
                    </Col>

                    {/* Cột 2: Giải pháp */}
                    <Col xs={24} md={12} lg={6} className="col-mid">
                        <h4 className="col-title">GIẢI PHÁP</h4>
                        <ul className="links">
                            <li>Hệ thống quản lý và giám sát tàu thuyền cận bờ bằng AIS phục vụ giám sát nạo vét</li>
                            <li>Hệ thống hỗ trợ đo vận tốc và góc tàu thuyền cập cảng e-Bas Eyesea</li>
                            <li>Hệ thống quan trắc khí tượng thủy hải văn</li>
                            <li>Hệ thống quản lý giám sát và điều phối giao thông hàng hải VTS</li>
                            <li>Hệ thống giám sát báo hiệu và bảo vệ công trình biển gần bờ & ngoài khơi</li>
                            <li>Hệ thống giám sát báo hiệu hàng hải</li>
                            <li>Giải pháp giám sát tàu thuyền khu vực tuyến ống & tuyến cáp</li>
                        </ul>
                    </Col>

                    {/* Cột 3: Dịch vụ */}
                    <Col xs={24} md={12} lg={6} className="col-mid">
                        <h4 className="col-title">DỊCH VỤ</h4>
                        <ul className="links">
                            <li>Phần mềm quản lý báo hiệu từ xa qua vệ tinh, AIS, GSM</li>
                            <li>Phần mềm kết cấu cơ sở dữ liệu, hạ tầng hàng hải</li>
                            <li>Cung cấp các thiết bị báo hiệu hàng hải</li>
                            <li>Phần mềm hỗ trợ điều độ tàu vào cảng</li>
                            <li>Dịch vụ bảo trì bảo dưỡng</li>
                        </ul>
                    </Col>

                    {/* Cột 4: Form đăng ký tư vấn */}
                    <Col xs={24} md={12} lg={6} className="col-right">
                        <h4 className="col-title">ĐĂNG KÝ TƯ VẤN</h4>

                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={onFinish}
                            className="consult-form"
                            requiredMark={false}
                        >
                            <Form.Item
                                name="name"
                                rules={[{ required: true, message: "Vui lòng nhập họ và tên" }]}
                            >
                                <Input placeholder="Họ và tên" />
                            </Form.Item>

                            <Form.Item
                                name="phone"
                                rules={[
                                    { required: true, message: "Vui lòng nhập số điện thoại" },
                                    { pattern: /^[0-9+\-\s]{8,20}$/, message: "Số điện thoại không hợp lệ" },
                                ]}
                            >
                                <Input placeholder="Số điện thoại" />
                            </Form.Item>

                            <Form.Item
                                name="company"
                                rules={[{ required: true, message: "Vui lòng nhập công ty" }]}
                            >
                                <Input placeholder="Công ty" />
                            </Form.Item>

                            <Form.Item
                                name="inbox"
                                rules={[{ required: true, message: "Vui lòng nhập lời nhắn" }]}
                            >
                                <Input.TextArea placeholder="Lời nhắn" autoSize={{ minRows: 4 }} />
                            </Form.Item>

                            <Button
                                htmlType="submit"
                                type="primary"
                                block
                                loading={loading}
                            >
                                ĐĂNG KÝ TƯ VẤN
                            </Button>
                        </Form>
                    </Col>
                </Row>

                <div className="bottom-bar">
                    © {new Date().getFullYear()} Eyesea. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
