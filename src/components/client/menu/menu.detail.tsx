import { Button, Card, Col, Row, Tag } from "antd";
import { getnewsPostAPI } from "@/services/api";
import { useEffect, useState } from "react";
import "./MenuDetail.scss"
import { useNavigate } from "react-router-dom";

interface IProps {
    currentMenu: IMenu | null;
    id: string | null;
}

const MenuDetail = (props: IProps) => {
    const { currentMenu, id } = props;
    const [listNewsPost, setListNewsPost] = useState<INewsPost[]>([]);
    const navigate = useNavigate();
    
    useEffect(() => {
        const initNewspost = async () => {
            if (!id) return;
            const res = await getnewsPostAPI(id);
            if (res && res.data?.result) {
                setListNewsPost(res.data.result);
            }
        };
        initNewspost();
    }, [id]);

    return (
        <div className="menu-detail-wrapper">
            <h2 className="menu-title">Giải pháp: {currentMenu?.name}</h2>
            
            <Row gutter={[0, 24]} className="news-vertical">
                {listNewsPost.map((post) => (
                    <Col key={post._id} span={24}>
                        <Card
                            hoverable
                            className="news-card-vertical"
                            bodyStyle={{ padding: 0 }}
                        >
                            <div className="news-row" onClick={() => navigate(`/newspost/${post._id}`)}>
                                <div className="image-wrapper">
                                    <img
                                        src={`${import.meta.env.VITE_BACKEND_URL}/images/newspost/${post.image}`}
                                        alt={post.name}
                                        className="news-image"
                                    />
                                    <div className="tag-overlay">GIẢI PHÁP</div>
                                </div>
                                <div className="news-content">
                                    <h4 className="news-title">{post.name}</h4>
                                    <Button type="primary">Xem thêm</Button>
                                </div>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>


        </div>
    );
};

export default MenuDetail;
