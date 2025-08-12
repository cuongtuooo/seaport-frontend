import { useEffect, useState } from "react";
import { Card, Skeleton, Empty } from "antd";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import { getMenusAPI, getnewsPostAPI } from "@/services/api";
import "styles/home.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type Menu = IMenu;           // nếu đã có type trong dự án, để nguyên
type Newspost = INewsPost;   // tương tự

const HomePage = () => {
    const [menus, setMenus] = useState<Menu[]>([]);
    const [postsByMenu, setPostsByMenu] = useState<Record<string, Newspost[]>>({});
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAll = async () => {
            try {
                setLoading(true);
                const resMenu = await getMenusAPI();
                const menuList: Menu[] = resMenu?.data?.result ?? resMenu?.data?.result ?? [];
                setMenus(menuList);

                // tải newspost theo từng menu song song
                const entries = await Promise.all(
                    menuList.map(async (m) => {
                        const res = await getnewsPostAPI(m._id as string);
                        const items: Newspost[] = res?.data?.result ?? res?.data?.result ?? [];
                        return [m._id as string, items] as const;
                    })
                );

                setPostsByMenu(Object.fromEntries(entries));
            } finally {
                setLoading(false);
            }
        };
        fetchAll();
    }, []);

    const sliderSettings: any = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        swipeToSlide: true,
        responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 3, slidesToScroll: 3 } },
            { breakpoint: 992, settings: { slidesToShow: 2, slidesToScroll: 2 } },
            { breakpoint: 576, settings: { slidesToShow: 1, slidesToScroll: 1 } },
        ],
    };

    const cdn = `${import.meta.env.VITE_BACKEND_URL}/images/newspost`;

    return (
        <div className="home-page">
            {/* Lặp theo menu -> mỗi menu là 1 card dọc */}
            {loading ? (
                <div className="home-loading">
                    {[...Array(2)].map((_, i) => (
                        <Card className="menu-card" key={i}>
                            <Skeleton active avatar paragraph={{ rows: 2 }} />
                            <div style={{ marginTop: 16 }}>
                                <Skeleton.Input active style={{ width: 220, height: 180, marginRight: 12 }} />
                                <Skeleton.Input active style={{ width: 220, height: 180, marginRight: 12 }} />
                                <Skeleton.Input active style={{ width: 220, height: 180 }} />
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                menus.map((menu) => {
                    const posts = postsByMenu[menu._id as string] || [];
                    return (
                        <Card className="menu-card" key={menu._id} bordered={false}>
                            <div className="menu-card__head">
                                <h2 className="menu-card__title">{menu.name}</h2>
                            </div>

                            {posts.length === 0 ? (
                                <Empty description="Chưa có bài viết" />
                            ) : (
                                <Slider {...sliderSettings} className="menu-card__slider">
                                    {posts.map((post) => (
                                        <div className="slide-item" key={post._id}>
                                            <div
                                                className="post-card"
                                                onClick={() => navigate(`/newspost/${post._id}`)}
                                                role="button"
                                            >
                                                <div className="post-thumb">
                                                    <img
                                                        src={`${cdn}/${post.image}`}
                                                        alt={post.name}
                                                        onError={(e) => {
                                                            (e.currentTarget as HTMLImageElement).src = "/placeholder.jpg";
                                                        }}
                                                    />
                                                </div>
                                                <div className="post-title" title={post.name}>
                                                    {post.name}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </Slider>
                            )}
                        </Card>
                    );
                })
            )}
        </div>
    );
};

export default HomePage;
