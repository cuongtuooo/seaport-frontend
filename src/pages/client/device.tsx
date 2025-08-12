import MobileFilter from '@/components/client/product/mobile.filter';
import { getProductsAPI, getCategoryAPI, getMenusAPI } from '@/services/api';
import { FilterTwoTone, ReloadOutlined } from '@ant-design/icons';
import {
    Row, Col, Form, Checkbox, Divider, InputNumber,
    Button, Rate, Tabs, Pagination, Spin,
    Input
} from 'antd';
import type { FormProps } from 'antd';
import { useEffect, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import 'styles/device.scss';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import DOMPurify from "dompurify";
type FieldType = {
    range: {
        from: number;
        to: number
    }
    category: string[]
};


const DevicePage = () => {
    const [searchTerm] = useOutletContext() as any;

    const [listCategory, setListCategory] = useState<{
        label: string, value: string
    }[]>([]);

    const [listMenu, setListMenu] = useState<{
        label: string, value: string
    }[]>([]);

    const [listProduct, setListProduct] = useState<IProductTable[]>([]);
    const [current, setCurrent] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [filter, setFilter] = useState<string>("");
    const [sortQuery, setSortQuery] = useState<string>("sort=-sold");
    const [showMobileFilter, setShowMobileFilter] = useState<boolean>(false);
    const [activeCat, setActiveCat] = useState<string>();
    const [form] = Form.useForm();

    const navigate = useNavigate();


    useEffect(() => {
        const initCategory = async () => {
            const res = await getCategoryAPI();
            if (res && res.data) {
                const d = res.data.result.map(item => {
                    return { label: item.name, value: item._id }
                })
                setListCategory(d);
            }
        }
        initCategory();
    }, []);

    useEffect(() => {
        fetchProduct();
    }, [current, pageSize, filter, sortQuery, searchTerm]);

    const fetchProduct = async () => {
        setIsLoading(true)
        let query = `current=${current}&pageSize=${pageSize}`;
        if (filter) {
            query += `&${filter}`;
        }
        if (sortQuery) {
            query += `&${sortQuery}`;
        }

        if (searchTerm) {
            query += `&mainText=/${searchTerm}/i`;
        }

        const res = await getProductsAPI(query);
        if (res && res.data) {
            setListProduct(res.data.result);
            setTotal(res.data.meta.total)
        }
        setIsLoading(false)
    }

    const handleOnchangePage = (pagination: { current: number, pageSize: number }) => {
        if (pagination && pagination.current !== current) {
            setCurrent(pagination.current)
        }
        if (pagination && pagination.pageSize !== pageSize) {
            setPageSize(pagination.pageSize)
            setCurrent(1);
        }

    }


    const handleChangeFilter = (changedValues: any, values: any) => {
        //only fire if category changes
        console.log("chekc ccasi changedValues là cái gì: ", changedValues)
        console.log("chekc ccasi values là cái gì: ", values)

        if (changedValues.category) {
            const cate = values.category;
            if (cate && cate.length > 0) {
                const f = cate.join(',');
                setFilter(`category=${f}`)
            } else {
                //reset data -> fetch all
                setFilter('');
            }
        }

    }

    const onFinish: FormProps<FieldType>['onFinish'] = async (values) => {
        if (values?.range?.from >= 0 && values?.range?.to >= 0) {
            let f = `price>=${values?.range?.from}&price<=${values?.range?.to}`;
            if (values?.category?.length) {
                const cate = values?.category?.join(',');
                f += `&category=${cate}`
            }
            setFilter(f);
        }

    }

    useEffect(() => {
        if (listCategory.length && !activeCat) {
            const first = listCategory[0].value;
            setActiveCat(first);
            setFilter(`category=${first}`);
        }
    }, [listCategory, activeCat]);
    // const items = [
    //     {
    //         key: "sort=-sold",
    //         label: `Phổ biến`,
    //         children: <></>,
    //     },
    //     {
    //         key: 'sort=-updatedAt',
    //         label: `Hàng Mới`,
    //         children: <></>,
    //     },
    //     {
    //         key: 'sort=price',
    //         label: `Giá Thấp Đến Cao`,
    //         children: <></>,
    //     },
    //     {
    //         key: 'sort=-price',
    //         label: `Giá Cao Đến Thấp`,
    //         children: <></>,
    //     },
    // ];
    
    // banner
    const ProductList = [
        { title: "Chí Phèo", img: "/banner/baner1.jpg" },
        { title: "Tuyển tập Nam Cao", img: "/banner/baner2.jpg" },
        { title: "Lão Hạc", img: "/banner/baner3.png" },
        { title: "Thạch Lam", img: "/banner/baner4.png" },
        { title: "Vũ Trọng Phụng", img: "/banner/baner5.png" },
        { title: "Những ngày xưa", img: "/banner/baner6.png" },
    ];

    const settings = {
        dots: false,
        infinite: true,
        speed: 4000,
        autoplay: true,
        autoplaySpeed: 0,
        cssEase: "linear",
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: false,
    };

    return (
        <>  
            <div style={{ maxWidth: 1000, marginLeft: 150 }}>
                <h2>Sản Phẩm</h2>
                <p>Báo hiệu hàng hải là thiết bị hoặc công trình, tàu thuyền được thiết lập
                và vận hành trên mặt nước hoặc trên đất liền để chỉ dẫn cho người đi biển hoặc tổ chức, 
                cá nhân liên quan định hướng, xác định vị trí của tàu thuyền. Vị trí và đặc tính của báo hiệu 
                có thể chỉ ra các giới hạn luồng hàng hải, các chướng ngại vật hay mối nguy hiểm đối với hàng hải để
                hàng hải an toàn, do đó việc duy trì hoạt động của báo
                hiệu hàng hải là nhiệm vụ vô cùng quan trọng của hoạt động bảo đảm an toàn hàng hải.</p>
            </div>
            <div style={{ background: '#fff', padding: "20px 0" }}>
                <div className="homepage-container" style={{ maxWidth: 1440, margin: '0 auto', overflow: "hidden" }}>
                    <Row gutter={[20, 20]}>
                        {/* <Col md={4} sm={0} xs={0}>
                            <div style={{ padding: "20px", background: '#fff', borderRadius: 5 }}>
                                <Form
                                    onFinish={onFinish}
                                    form={form}
                                    onValuesChange={(changedValues, values) => handleChangeFilter(changedValues, values)}
                                >
                                    <Form.Item
                                        name="category"
                                        labelCol={{ span: 24 }}
                                    >
                                        <Checkbox.Group>
                                            <Row>
                                                {listCategory?.map((item, index) => {
                                                    return (
                                                        <Col span={24} key={`index-${index}`} style={{ padding: '7px 0' }}>
                                                            <Checkbox value={item.value} >
                                                                {item.label}
                                                            </Checkbox>
                                                        </Col>
                                                    )
                                                })}
                                            </Row>
                                        </Checkbox.Group>
                                    </Form.Item>
                                </Form>
                            </div>
                        </Col> */}

                        <Col md={20} xs={24} >
                            <Spin spinning={isLoading} tip="Loading...">
                                <div style={{ padding: 20, background: '#fff', borderRadius: 5 }}>
                                    {/* Tabs = danh mục */}
                                    <Tabs
                                        activeKey={activeCat}                             // <-- thay vì listCategory?.[0]?.value
                                        items={listCategory.map(c => ({ key: c.value, label: c.label }))}
                                        onChange={(catId) => {
                                            setActiveCat(catId);                            // <-- thêm dòng này
                                            setFilter(`category=${catId}`);
                                            setCurrent(1);
                                        }}
                                        style={{ marginBottom: 24 }}
                                    />

                                    {/* Danh sách sản phẩm theo chiều dọc */}
                                    <div className="product-vertical">
                                        {listProduct?.map((item) => (
                                            <div className="product-block" key={item._id}>
                                                <h2  >{item.name}</h2>

                                                <Row gutter={[24, 24]} align="top" wrap>
                                                    <Col xs={24} md={8} className="col-left">
                                                        <h2 className="product-title">{item.mainText}</h2>
                                                    </Col>

                                                    <Col xs={24} md={8} className="col-center">
                                                        <div className="product-image">
                                                            <img src={`${import.meta.env.VITE_BACKEND_URL}/images/Product/${item.image}`} alt={item.name || item.mainText} />
                                                        </div>
                                                    </Col>

                                                    <Col xs={24} md={8} className="col-right">
                                                        <div className="product-desc" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.desc || '') }} />
                                                    </Col>
                                                </Row>

                                                <Divider />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Spin>
                        </Col>
                    </Row>
                </div>
            </div>
            <MobileFilter
                isOpen={showMobileFilter}
                setIsOpen={setShowMobileFilter}
                handleChangeFilter={handleChangeFilter}
                listCategory={listCategory}
                onFinish={onFinish}
            />
        </>
    )
}

export default DevicePage;