import MenuDetail from "@/components/client/menu/menu.detail";
import MenuLoader from "@/components/client/menu/menu.loader";
import { getMenuByIdAPI } from "@/services/api";
import { App } from "antd";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";



const MenuPage = () => { 
    let { id } = useParams();
    const { notification } = App.useApp();
    const [currentMenu, setCurrentMenu] = useState<IMenu | null>(null);
    const [isLoadingMenu, setIsLoadingMenu] = useState<boolean>(true);

    useEffect(() => {
        if (id) {
            const fetchMenuById = async () => {
                setIsLoadingMenu(true);
                const res = await getMenuByIdAPI(id);
                console.log("check res.dat của Menu: ", res.data)
                if (res && res.data) {
                    setCurrentMenu(res.data);
                } else {
                    notification.error({
                        message: 'Đã có lỗi xảy ra',
                        description: res.message
                    })
                }
                setIsLoadingMenu(false);
            }
            fetchMenuById();
        }
    }, [id])
    return (
        <div>
            {/* {isLoadingMenu ?
                <MenuLoader />
                :
                <MenuDetail 
                    currentMenu={currentMenu}
                />
            } */}
            <MenuDetail
                id={id as string}
                currentMenu={currentMenu}
            />
        </div>
    )
}

export default MenuPage;