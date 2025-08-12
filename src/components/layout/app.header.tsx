import { useEffect, useState } from 'react';
import { FaReact } from 'react-icons/fa'
import { FiShoppingCart } from 'react-icons/fi';
import { VscSearchFuzzy } from 'react-icons/vsc';
import { Divider, Badge, Drawer, Avatar, Popover, Empty, Modal, Form, Input, Button, message } from 'antd';
import { Dropdown, Space } from 'antd';
import { useNavigate } from 'react-router';
import './app.header.scss';
import { Link } from 'react-router-dom';
import { useCurrentApp } from 'components/context/app.context';
import { getMenusAPI, logoutAPI, createOrderAPIs } from '@/services/api'; // <-- import API tư vấn
import ManageAccount from '../client/account';
import { isMobile } from 'react-device-detect';

interface IProps {
    searchTerm: string;
    setSearchTerm: (v: string) => void;
}

type ConsultForm = {
    name: string;
    phone: string;
    company: string; // (UI có thể hiện Email, nhưng gửi đúng param 'company')
    inbox: string;
};

const AppHeader = (props: IProps) => {
    const [openDrawer, setOpenDrawer] = useState(false);
    const [openManageAccount, setOpenManageAccount] = useState<boolean>(false);
    const [openConsult, setOpenConsult] = useState(false);            // <-- modal CTA
    const [consultLoading, setConsultLoading] = useState(false);
    const [consultForm] = Form.useForm<ConsultForm>();

    const {
        isAuthenticated, user, setUser, setIsAuthenticated,
        carts, setCarts
    } = useCurrentApp();

    const navigate = useNavigate();

    const handleLogout = async () => {
        const res = await logoutAPI();
        if (res.data) {
            setUser(null);
            setCarts([]);
            setIsAuthenticated(false);
            localStorage.removeItem("access_token");
            localStorage.removeItem("carts");
        }
    }

    const [listMenu, setListMenu] = useState<{ label: string, value: string }[]>([]);

    useEffect(() => {
        const initMenu = async () => {
            const res = await getMenusAPI();
            if (res && res.data) {
                const d = res.data.result.map((item: any) => ({ label: item.name, value: item._id }));
                setListMenu(d);
            }
        }
        initMenu();
    }, []);

    // let items = [
    //     {
    //         label: <label style={{ cursor: 'pointer' }} onClick={() => setOpenManageAccount(true)}>Quản lý tài khoản</label>,
    //         key: 'account',
    //     },
    //     {
    //         label: <Link to="/history">Lịch sử mua hàng</Link>,
    //         key: 'history',
    //     },
    //     {
    //         label: <label style={{ cursor: 'pointer' }} onClick={() => handleLogout()}>Đăng xuất</label>,
    //         key: 'logout',
    //     },
    // ];
    // if (user?.role.name === 'SUPER_ADMIN') {
    //     items.unshift({ label: <Link to='/admin'>Trang quản trị</Link>, key: 'admin' })
    // }

    // submit form tư vấn
    const onSubmitConsult = async (values: ConsultForm) => {
        try {
            setConsultLoading(true);
            await createOrderAPIs(values.name, values.phone, values.company, values.inbox);
            message.success('Đã gửi thông tin. Chúng tôi sẽ liên hệ sớm!');
            consultForm.resetFields();
            setOpenConsult(false);
        } catch (e) {
            console.error(e);
            message.error('Gửi thông tin thất bại, vui lòng thử lại!');
        } finally {
            setConsultLoading(false);
        }
    };

    return (
        <>
            <div className='header-container'>
                <header className="page-header">
                    {/* Left: toggle + logo */}
                    <div className="page-header__top">
                        <div className="page-header__toggle" onClick={() => setOpenDrawer(true)}>☰</div>
                        <div className='page-header__logo'>
                            <span className='logo'>
                                <span onClick={() => navigate('/')}> <FaReact className='rotate icon-react' />EyeSea </span>
                            </span>
                        </div>
                    </div>

                    {/* Center: menu */}
                    <div className="page-header__menu">
                        <div className="page-header__menu-inner">
                            {listMenu?.map((item) => (
                                <span
                                    key={item.value}
                                    className="menu-item"
                                    onClick={() => navigate(`/menu/${item.value}`)}
                                >
                                    {item.label}
                                </span>
                            ))}
                            <span className="menu-item" onClick={() => navigate(`/device`)}>Thiết bị</span>
                        </div>
                    </div>

                    {/* Right: CTA + auth */}
                    <nav className="page-header__actions">
                        <Button type="primary" className="cta-pill" onClick={() => setOpenConsult(true)}>
                            TƯ VẤN HỢP TÁC
                        </Button>

                        {/* <ul id="navigation" className="navigation">
                            <li className="navigation__item mobile">
                                {!isAuthenticated ? (
                                    <span onClick={() => navigate('/login')}> Đăng nhập/Đăng kí</span>
                                ) : (
                                    <Dropdown menu={{ items }} trigger={['click']}>
                                        <Space>{user?.name}</Space>
                                    </Dropdown>
                                )}
                            </li>
                        </ul> */}
                    </nav>
                </header>
            </div>

            {/* Drawer mobile */}
            <Drawer title="Menu chức năng" placement="left" onClose={() => setOpenDrawer(false)} open={openDrawer}>
                <p>Quản lý tài khoản</p>
                <Divider />
                <p onClick={() => handleLogout()}>Đăng xuất</p>
                <Divider />
            </Drawer>

            {/* Manage Account */}
            <ManageAccount isModalOpen={openManageAccount} setIsModalOpen={setOpenManageAccount} />

            {/* Modal tư vấn */}
            <Modal
                title="Liên hệ"
                open={openConsult}
                onCancel={() => setOpenConsult(false)}
                footer={null}
                centered
                width={860}
                destroyOnClose
            >
                <p style={{ marginTop: -8, color: "#475569" }}>
                    Quý khách vui lòng để lại thông tin. Chúng tôi sẽ chủ động liên hệ lại trong thời gian sớm nhất để tư vấn và hỗ trợ.
                </p>

                <Form
                    form={consultForm}
                    layout="vertical"
                    onFinish={onSubmitConsult}
                    requiredMark={false}
                    initialValues={{ name: '', phone: '', company: '', inbox: '' }}
                >
                    <Form.Item label="Họ và tên" name="name" rules={[{ required: true, message: "Vui lòng nhập họ và tên" }]}>
                        <Input placeholder="Nguyễn Văn A" />
                    </Form.Item>

                    <Form.Item
                        label="Số điện thoại"
                        name="phone"
                        rules={[
                            { required: true, message: "Vui lòng nhập số điện thoại" },
                            { pattern: /^[0-9+\-\s]{8,20}$/, message: "Số điện thoại không hợp lệ" },
                        ]}
                    >
                        <Input placeholder="0901234567" />
                    </Form.Item>

                    {/* UI có thể ghi 'Email', nhưng map vào 'company' để gửi đúng API */}
                    <Form.Item label="Email" name="company" rules={[{ required: true, message: "Vui lòng nhập email" }]}>
                        <Input placeholder="sample@helloworld.com" />
                    </Form.Item>

                    <Form.Item label="Message" name="inbox" rules={[{ required: true, message: "Vui lòng nhập lời nhắn" }]}>
                        <Input.TextArea placeholder="Message" autoSize={{ minRows: 5 }} />
                    </Form.Item>

                    <Button htmlType="submit" type="primary" block size="large" loading={consultLoading}>
                        GỬI THÔNG TIN
                    </Button>
                </Form>
            </Modal>
        </>
    )
};

export default AppHeader;
