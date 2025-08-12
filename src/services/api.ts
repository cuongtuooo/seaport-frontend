import axios from 'services/axios.customize';

export const loginAPI = (username: string, password: string) => {
    const urlBackend = "/api/v1/auth/login";
    return axios.post<IBackendRes<ILogin>>(urlBackend, { username, password }, {
        headers: {
            delay: 1000
        }
    })
}

export const registerAPI = (name: string, email: string, password: string, phone: string) => {
    const urlBackend = "/api/v1/auth/register";
    return axios.post<IBackendRes<IRegister>>(urlBackend, { name, email, password, phone })
}

export const fetchAccountAPI = () => {
    const urlBackend = "/api/v1/auth/account";
    return axios.get<IBackendRes<IFetchAccount>>(urlBackend, {
        headers: {
            delay: 100
        }
    })
}

export const logoutAPI = () => {
    const urlBackend = "/api/v1/auth/logout";
    return axios.get<IBackendRes<IRegister>>(urlBackend)
}

export const getUsersAPI = (query: string) => {
    const urlBackend = `/api/v1/users?${query}`;
    return axios.get<IBackendRes<IModelPaginate<IUserTable>>>(urlBackend)
}

export const createUserAPI = (name: string, email: string,
    password: string, phone: string) => {
    const urlBackend = "/api/v1/users";
    return axios.post<IBackendRes<IRegister>>(urlBackend,
        { name, email, password, phone, role:"6883003aac8a30a7ede53073" })
}

export const bulkCreateUserAPI = (hoidanit: {
    name: string;
    password: string;
    email: string;
    phone: string;
}[]) => {
    const urlBackend = "/api/v1/user/bulk-create";
    return axios.post<IBackendRes<IResponseImport>>(urlBackend, hoidanit)
}

export const updateUserAPI = (_id: string, name: string, phone: string) => {
    const urlBackend = `/api/v1/users`;
    return axios.patch<IBackendRes<IRegister>>(urlBackend,
        { _id, name, phone })
}

export const deleteUserAPI = (_id: string) => {
    const urlBackend = `/api/v1/user/${_id}`;
    return axios.delete<IBackendRes<IRegister>>(urlBackend)
}
// products
export const getProductsAPI = (query: string) => {
    const urlBackend = `/api/v1/Product?${query}`;
    return axios.get<IBackendRes<IModelPaginate<IProductTable>>>(urlBackend,
        {
            headers: {
                delay: 100
            }
        }
    )
}
// category
export const getCategoriesAPI = (query: string) => {
    const urlBackend = `/api/v1/category?${query}`;
    return axios.get<IBackendRes<IModelPaginate<ICategory>>>(urlBackend,
        {
            headers: {
                delay: 100
            }
        }
    )
}

export const getCategoryAPI = () => {
    const urlBackend = `/api/v1/category`;
    return axios.get<IBackendRes<IModelPaginate<ICategory>>>(urlBackend);
}

export const createCategoryAPI = (
    name: string
) => {
    const urlBackend = "/api/v1/category";
    return axios.post<IBackendRes<IRegister>>(urlBackend,
        { name})
}

export const updateCategoryAPI = (
    _id: string, name: string,
) => {
    const urlBackend = `/api/v1/category/${_id}`;
    return axios.patch<IBackendRes<IRegister>>(urlBackend,
        { name})
}

export const deleteCategoryAPI = (_id: string) => {
    const urlBackend = `/api/v1/category/${_id}`;
    return axios.delete<IBackendRes<IRegister>>(urlBackend)
}

// menu
export const getMenusAPI = () => {
    const urlBackend = `/api/v1/menu`;
    return axios.get<IBackendRes<IModelPaginate<IMenu>>>(urlBackend)
}

export const getMenusAPIs = (query:string) => {
    const urlBackend = `/api/v1/menu?${query}`;
    return axios.get<IBackendRes<IModelPaginate<IMenu>>>(urlBackend, {
        headers: {
            delay: 100
        }
    })
}

export const getMenuByIdAPI = (_id:string) => {
    const urlBackend = `/api/v1/menu/${_id}`;
    return axios.get<IBackendRes<IMenu>>(urlBackend)
}


export const createMenuAPI = (
    name: string
) => {
    const urlBackend = "/api/v1/menu";
    return axios.post<IBackendRes<IRegister>>(urlBackend,
        { name })
}

export const updateMenuAPI = (
    _id: string, name: string,
) => {
    const urlBackend = `/api/v1/menu/${_id}`;
    return axios.patch<IBackendRes<IRegister>>(urlBackend,
        { name })
}

export const deleteMenuAPI = (_id: string) => {
    const urlBackend = `/api/v1/menu/${_id}`;
    return axios.delete<IBackendRes<IRegister>>(urlBackend)
}

// newspost
export const getnewsPostAPI = (id:string) => {
    const urlBackend = `/api/v1/newspost?menu=${id}`;
    return axios.get<IBackendRes<IModelPaginate<INewsPost>>>(urlBackend)
}

export const getnewsPostsAPI = (query: string) => {
    const urlBackend = `/api/v1/newspost?${query}`;
    return axios.get<IBackendRes<IModelPaginate<INewsPost>>>(urlBackend)
}

export const getNewspostByIdAPI = (id: string) => {
    const urlBackend = `/api/v1/newspost/${id}`;
    return axios.get<IBackendRes<INewsPost>>(urlBackend)
}

export const createNewspostAPI = (
    name: string, mainText: string, image: string, menu: string
) => {
    const urlBackend = "/api/v1/newspost";
    return axios.post<IBackendRes<IRegister>>(urlBackend,
        { name, mainText,menu, image  })
}

export const updateNewspostAPI = (
    _id: string, name: string, mainText: string,  image: string, menu:string
) => {
    const urlBackend = `/api/v1/newspost/${_id}`;
    return axios.patch<IBackendRes<IRegister>>(urlBackend,
        { name, mainText, menu, image })
}

export const deleteNewspostAPI = (_id: string) => {
    const urlBackend = `/api/v1/newspost/${_id}`;
    return axios.delete<IBackendRes<IRegister>>(urlBackend)
}

export const uploadFileAPI = (fileImg: any, folder: string) => {
    const bodyFormData = new FormData();
    bodyFormData.append('fileUpload', fileImg);
    return axios<IBackendRes<{
        fileName: string
    }>>({
        method: 'post',
        url: '/api/v1/files/upload',
        data: bodyFormData,
        headers: {
            "upload-type": folder
        },
    });
}


export const createProductAPI = (
    name: string, image:string, mainText: string, 
    desc:string, category: string,
) => {
    const urlBackend = "/api/v1/Product";
    return axios.post<IBackendRes<IRegister>>(urlBackend,
        { name, mainText, desc, image,  category })
}


export const updateProductAPI = (
    _id: string, name: string, image: string, mainText: string,
    desc: string, category: string,
) => {
    const urlBackend = `/api/v1/Product/${_id}`;
    return axios.patch<IBackendRes<IRegister>>(urlBackend,
        { name, mainText, desc, image, category })
}


export const deleteProductAPI = (_id: string) => {
    const urlBackend = `/api/v1/Product/${_id}`;
    return axios.delete<IBackendRes<IRegister>>(urlBackend)
}

export const getProductByIdAPI = (id: string) => {
    const urlBackend = `/api/v1/Product/${id}`;
    return axios.get<IBackendRes<IProductTable>>(urlBackend,
        {
            headers: {
                delay: 100
            }
        }
    )
}

export const createOrderAPI = (
    name: string, address: string,
    phone: string, totalPrice: number,
    type: string, detail: any
) => {
    const urlBackend = "/api/v1/order";
    return axios.post<IBackendRes<IRegister>>(urlBackend,
        { name, address, phone, totalPrice, type, detail })
}

export const getHistoryAPI = () => {
    const urlBackend = `/api/v1/history`;
    return axios.get<IBackendRes<IHistory[]>>(urlBackend)
}

export const updateUserInfoAPI = (
    _id: string, avatar: string, email:string,
    name: string, phone: string, role:string) => {
    const urlBackend = `/api/v1/users`;
    return axios.patch<IBackendRes<IRegister>>(urlBackend,
        { name, phone, avatar, _id, role, email })
}

export const updateUserPasswordAPI = (
    email: string, oldpass: string, newpass: string) => {
    const urlBackend = "/api/v1/users/change-password";
    return axios.post<IBackendRes<IRegister>>(urlBackend,
        { email, oldpass, newpass })
}

export const getOrdersAPI = (query: string) => {
    const urlBackend = `/api/v1/consultation?${query}`;
    return axios.get<IBackendRes<IModelPaginate<IOrder>>>(urlBackend)
}

export const createOrderAPIs = (
    name: string, phone: string, company: string, 
    inbox:string
) => {
    const urlBackend = `/api/v1/consultation`;
    return axios.post<IBackendRes<IOrder>>(urlBackend, {
        name, phone, company, inbox
    })
}

export const getDashboardAPI = () => {
    const urlBackend = `/api/v1/dashboard`;
    return axios.get<IBackendRes<{
        totalOrders: number;
        // countUser: number;
        totalProducts: number;
    }>>(urlBackend)
}

