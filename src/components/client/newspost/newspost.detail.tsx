import "./Newspost.scss"

interface IProps {
    currentNewspost: INewsPost | null;
    id: string | null;
}

const NewspostDetail = (props: IProps) => {
    const { currentNewspost, id } = props;
    
   

    return (
        <div className="Newspost-detail-wrapper">
            <img
                src={`${import.meta.env.VITE_BACKEND_URL}/images/newspost/${currentNewspost?.image}`}
                className="news-image"
                width={"100%"}
            />
            <h2 className="Newspost-title">Giải pháp: {currentNewspost?.name}</h2>

            <div
                style={{ fontSize: 20}}
                className="main-text-content"
                dangerouslySetInnerHTML={{ __html: currentNewspost?.mainText || "" }}
            />
        </div>
    );
};

export default NewspostDetail;
