import NewspostDetail from "@/components/client/newspost/newspost.detail";
import { getNewspostByIdAPI } from "@/services/api";
import { App } from "antd";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";



const NewspostPage = () => { 
    let { id } = useParams();
    const { notification } = App.useApp();
    const [currentNewspost, setCurrentNewspost] = useState<INewsPost | null>(null);

    useEffect(() => {
        if (id) {
            const fetchNewspostById = async () => {
                const res = await getNewspostByIdAPI(id);
                console.log("check res.dat của Newspost: ", res.data)
                if (res && res.data) {
                    setCurrentNewspost(res.data);
                } else {
                    notification.error({
                        message: 'Đã có lỗi xảy ra',
                        description: res.message
                    })
                }
            }
            fetchNewspostById();
        }
    }, [id])
    return (
        <div>
            <NewspostDetail
                id={id as string}
                currentNewspost={currentNewspost}
            />
        </div>
    )
}

export default NewspostPage;